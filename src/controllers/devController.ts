import { Request, Response } from 'express';
import { prisma } from '../prisma';

export const seedDatabase = async (req: Request, res: Response) => {
  try {
    console.log('[DevController] Seeding database via API...');
    
    // Clean up database
    await prisma.sentNotification.deleteMany();
    await prisma.chatMessage.deleteMany();
    await prisma.chatRoomMember.deleteMany();
    await prisma.chatRoom.deleteMany();
    await prisma.threadComment.deleteMany();
    await prisma.discussionThread.deleteMany();
    await prisma.milestone.deleteMany();
    await prisma.project.deleteMany();
    await prisma.user.deleteMany();

    // Create Users
    const citizen = await prisma.user.create({
      data: {
        email: 'citizen@example.com',
        name: 'Amit Sharma',
        role: 'CITIZEN',
        phoneNumber: '+919876543210',
      },
    });

    const mentor = await prisma.user.create({
      data: {
        email: 'mentor@example.com',
        name: 'Dr. Rajesh Patel',
        role: 'MENTOR',
        phoneNumber: '+919876543211',
      },
    });

    const universityTeam = await prisma.user.create({
      data: {
        email: 'university@example.com',
        name: 'IIT Delhi Tech Team',
        role: 'UNIVERSITY_TEAM',
        phoneNumber: '+919876543212',
      },
    });

    const sponsor = await prisma.user.create({
      data: {
        email: 'sponsor@example.com',
        name: 'Tata Industries Sponsor',
        role: 'INDUSTRY_SPONSOR',
        phoneNumber: '+919876543213',
      },
    });

    // Create a Project
    const project = await prisma.project.create({
      data: {
        title: 'Smart Waste Management System',
        description: 'An IoT-based real-time garbage tracking and sorting system for Delhi NCR.',
        status: 'IN_PROGRESS',
        creatorId: citizen.id,
        mentorId: mentor.id,
        universityTeamId: universityTeam.id,
        sponsorId: sponsor.id,
      },
    });

    // Create Milestones
    const milestone1 = await prisma.milestone.create({
      data: {
        projectId: project.id,
        title: 'Hardware Prototype Design',
        description: 'Designing the IoT sensor array and microcontroller casing.',
        status: 'COMPLETED',
        dueDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      },
    });

    const milestone2 = await prisma.milestone.create({
      data: {
        projectId: project.id,
        title: 'Cloud Integration & API Setup',
        description: 'Setting up the MQTT server and public dashboard backend APIs.',
        status: 'PENDING',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      },
    });

    // Create a Discussion Thread
    const thread = await prisma.discussionThread.create({
      data: {
        projectId: project.id,
        title: 'Hardware component constraints for Waste Bin Sensors',
        creatorId: citizen.id,
      },
    });

    // Create comments
    await prisma.threadComment.create({
      data: {
        threadId: thread.id,
        authorId: mentor.id,
        content: 'I recommend using ESP32 over Arduino Uno for built-in Wi-Fi and Bluetooth capabilities.',
      },
    });

    await prisma.threadComment.create({
      data: {
        threadId: thread.id,
        authorId: citizen.id,
        content: 'Understood, Dr. Rajesh. We will adjust the prototype specs to use ESP32.',
      },
    });

    // Create a Chat Room for Citizens and Mentors
    const chatRoom = await prisma.chatRoom.create({
      data: {
        name: 'Amit & Dr. Rajesh (Direct Message)',
        isGroup: false,
      },
    });

    await prisma.chatRoomMember.createMany({
      data: [
        { chatRoomId: chatRoom.id, userId: citizen.id },
        { chatRoomId: chatRoom.id, userId: mentor.id },
      ],
    });

    // Create a few messages
    await prisma.chatMessage.create({
      data: {
        chatRoomId: chatRoom.id,
        senderId: citizen.id,
        content: 'Hello Sir, could you please review the project milestone 1 docs?',
      },
    });

    await prisma.chatMessage.create({
      data: {
        chatRoomId: chatRoom.id,
        senderId: mentor.id,
        content: 'Yes Amit, I am looking into it. Will post review feedback shortly.',
      },
    });

    res.status(200).json({
      message: 'Database seeded successfully',
      data: {
        users: { citizen, mentor, universityTeam, sponsor },
        project,
        milestones: [milestone1, milestone2],
        thread,
        chatRoom
      }
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: 'Failed to seed database', details: err.message });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to retrieve users', details: err.message });
  }
};
