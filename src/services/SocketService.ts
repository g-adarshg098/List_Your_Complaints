import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';

class SocketService {
  private io: Server | null = null;
  // Map of userId -> array of socketIds (handles multiple tabs/devices)
  private userSockets: Map<string, string[]> = new Map();

  initialize(server: HttpServer) {
    this.io = new Server(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST'],
      },
    });

    this.io.on('connection', (socket: Socket) => {
      const userId = socket.handshake.query.userId as string;
      
      if (userId) {
        this.registerUserSocket(userId, socket.id);
        console.log(`[SocketService] User ${userId} connected with socket ID ${socket.id}`);
      } else {
        console.log(`[SocketService] Anonymous client connected: socket ID ${socket.id}`);
      }

      // Handle joining chat rooms
      socket.on('join_room', (chatRoomId: string) => {
        socket.join(chatRoomId);
        console.log(`[SocketService] Socket ${socket.id} joined room ${chatRoomId}`);
      });

      // Handle leaving chat rooms
      socket.on('leave_room', (chatRoomId: string) => {
        socket.leave(chatRoomId);
        console.log(`[SocketService] Socket ${socket.id} left room ${chatRoomId}`);
      });

      // Typing indicators
      socket.on('typing', (data: { chatRoomId: string; userId: string; userName: string; isTyping: boolean }) => {
        socket.to(data.chatRoomId).emit('user_typing', data);
      });

      socket.on('disconnect', () => {
        if (userId) {
          this.removeUserSocket(userId, socket.id);
          console.log(`[SocketService] User ${userId} disconnected: socket ID ${socket.id}`);
        } else {
          console.log(`[SocketService] Anonymous client disconnected: socket ID ${socket.id}`);
        }
      });
    });

    console.log('[SocketService] Socket.io initialized successfully.');
  }

  private registerUserSocket(userId: string, socketId: string) {
    const existing = this.userSockets.get(userId) || [];
    if (!existing.includes(socketId)) {
      existing.push(socketId);
      this.userSockets.set(userId, existing);
    }
  }

  private removeUserSocket(userId: string, socketId: string) {
    const existing = this.userSockets.get(userId);
    if (existing) {
      const updated = existing.filter((id) => id !== socketId);
      if (updated.length === 0) {
        this.userSockets.delete(userId);
      } else {
        this.userSockets.set(userId, updated);
      }
    }
  }

  /**
   * Pushes a direct message or event to all active sockets of a specific user
   */
  sendToUser(userId: string, event: string, data: any): boolean {
    if (!this.io) {
      console.warn('[SocketService] Socket.io is not initialized.');
      return false;
    }

    const sockets = this.userSockets.get(userId);
    if (sockets && sockets.length > 0) {
      sockets.forEach((socketId) => {
        this.io?.to(socketId).emit(event, data);
      });
      return true;
    }
    return false;
  }

  /**
   * Broadcasts an event to a Socket.io room (e.g. ChatRoom)
   */
  sendToRoom(roomId: string, event: string, data: any, excludeSocketId?: string) {
    if (!this.io) {
      console.warn('[SocketService] Socket.io is not initialized.');
      return;
    }

    if (excludeSocketId) {
      this.io.to(roomId).except(excludeSocketId).emit(event, data);
    } else {
      this.io.to(roomId).emit(event, data);
    }
  }

  /**
   * Checks if a user is online
   */
  isUserOnline(userId: string): boolean {
    const sockets = this.userSockets.get(userId);
    return sockets !== undefined && sockets.length > 0;
  }
}

export const socketService = new SocketService();
