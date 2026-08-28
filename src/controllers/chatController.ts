import { Request, Response } from 'express';
import { prisma } from '../prisma';
import { socketService } from '../services/SocketService';
import { notificationService } from '../services/NotificationService';

export const createChatRoom = async (req: Request, res: Response) => {
  try {
    const { name, isGroup, userIds } = req.body; // userIds is an array of strings

    if (!userIds || !Array.isArray(userIds) || userIds.length < 2) {
      return res.status(400).json({ error: 'Chat room must contain at least 2 users' });
    }

    // Verify all users exist
    const usersCount = await prisma.user.count({
      where: { id: { in: userIds } },
    });

    if (usersCount !== userIds.length) {
      return res.status(400).json({ error: 'One or more user IDs are invalid' });
    }

    // For 1-on-1 chats, check if a direct chat between these two users already exists
    if (!isGroup && userIds.length === 2) {
      const existingRooms = await prisma.chatRoom.findMany({
        where: { isGroup: false },
        include: { members: true },
      });

      const existingRoom = existingRooms.find((room) => {
        const memberIds = room.members.map((m) => m.userId);
        return memberIds.includes(userIds[0]) && memberIds.includes(userIds[1]);
      });

      if (existingRoom) {
        return res.status(200).json(existingRoom);
      }
    }

    // Create the room
    const chatRoom = await prisma.chatRoom.create({
      data: {
        name,
        isGroup: !!isGroup,
      },
    });

    // Create memberships
    const memberships = userIds.map((userId) => ({
      chatRoomId: chatRoom.id,
      userId,
    }));

    await prisma.chatRoomMember.createMany({
      data: memberships,
    });

    const detailedRoom = await prisma.chatRoom.findUnique({
      where: { id: chatRoom.id },
      include: {
        members: {
          include: {
            user: true,
          },
        },
      },
    });

    res.status(201).json(detailedRoom);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to create chat room', details: err.message });
  }
};

export const getUserChatRooms = async (req: Request, res: Response) => {
  try {
    const { userId } = req.query;

    if (!userId || typeof userId !== 'string') {
      return res.status(400).json({ error: 'userId query parameter is required' });
    }

    const memberships = await prisma.chatRoomMember.findMany({
      where: { userId },
      select: { chatRoomId: true },
    });

    const roomIds = memberships.map((m) => m.chatRoomId);

    const rooms = await prisma.chatRoom.findMany({
      where: { id: { in: roomIds } },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    res.status(200).json(rooms);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to retrieve chat rooms', details: err.message });
  }
};

export const getRoomMessages = async (req: Request, res: Response) => {
  try {
    const { id: chatRoomId } = req.params;

    const messages = await prisma.chatMessage.findMany({
      where: { chatRoomId },
      include: {
        sender: true,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });

    res.status(200).json(messages);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to retrieve messages', details: err.message });
  }
};

export const sendChatMessage = async (req: Request, res: Response) => {
  try {
    const { id: chatRoomId } = req.params;
    const { senderId, content } = req.body;

    const message = await prisma.chatMessage.create({
      data: {
        chatRoomId,
        senderId,
        content,
      },
      include: {
        sender: true,
        chatRoom: {
          include: {
            members: true,
          },
        },
      },
    });

    // 1. Emit the message via WebSockets to all clients in the room
    socketService.sendToRoom(chatRoomId, 'new_message', message);

    // 2. Identify other members and send push/email/SMS notifications to offline members
    const senderName = message.sender.name;
    const roomName = message.chatRoom.name || 'Direct Chat';
    
    const otherMembers = message.chatRoom.members.filter(
      (member) => member.userId !== senderId
    );

    for (const member of otherMembers) {
      const isOnline = socketService.isUserOnline(member.userId);
      if (!isOnline) {
        // If offline, notify through other channels
        const title = message.chatRoom.isGroup ? `New group message in "${roomName}"` : `New message from ${senderName}`;
        const snippet = content.length > 50 ? `${content.substring(0, 47)}...` : content;
        
        await notificationService.createNotification(
          member.userId,
          title,
          snippet,
          'CHAT_MESSAGE'
        );
      }
    }

    res.status(201).json(message);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to send chat message', details: err.message });
  }
};
