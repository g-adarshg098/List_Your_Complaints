import { Request, Response } from 'express';
import { prisma } from '../prisma';
import { notificationService } from '../services/NotificationService';

export const createThread = async (req: Request, res: Response) => {
  try {
    const { projectId, milestoneId, title, creatorId } = req.body;

    const thread = await prisma.discussionThread.create({
      data: {
        projectId,
        milestoneId,
        title,
        creatorId,
      },
      include: {
        project: true,
        milestone: true,
      },
    });

    // Notify other project stakeholders about a new discussion thread
    if (projectId) {
      const project = await prisma.project.findUnique({ where: { id: projectId } });
      const stakeholders = [
        project?.creatorId,
        project?.mentorId,
        project?.sponsorId,
        project?.universityTeamId,
      ].filter((id): id is string => !!id && id !== creatorId);

      const creator = await prisma.user.findUnique({ where: { id: creatorId } });
      const creatorName = creator ? creator.name : 'A participant';

      if (stakeholders.length > 0) {
        await notificationService.notifyUsers(
          stakeholders,
          'New Discussion Thread Started',
          `${creatorName} started a thread: "${title}" in project "${project?.title}"`,
          'THREAD_ACTIVITY'
        );
      }
    }

    res.status(201).json(thread);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to create discussion thread', details: err.message });
  }
};

export const getProjectThreads = async (req: Request, res: Response) => {
  try {
    const { projectId } = req.params;

    const threads = await prisma.discussionThread.findMany({
      where: { projectId },
      include: {
        creator: true,
        comments: {
          include: {
            author: true,
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
      },
    });

    res.status(200).json(threads);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch threads', details: err.message });
  }
};

export const createComment = async (req: Request, res: Response) => {
  try {
    const { threadId } = req.params;
    const { authorId, content } = req.body;

    const comment = await prisma.threadComment.create({
      data: {
        threadId,
        authorId,
        content,
      },
      include: {
        author: true,
        thread: {
          include: {
            project: true,
          },
        },
      },
    });

    // Determine who to notify
    const thread = comment.thread;
    const project = thread.project;

    // Collect all unique participant user IDs
    const participants = new Set<string>();

    // 1. Thread creator
    if (thread.creatorId !== authorId) {
      participants.add(thread.creatorId);
    }

    // 2. Previous commentators
    const previousComments = await prisma.threadComment.findMany({
      where: { threadId },
      select: { authorId: true },
    });
    previousComments.forEach((c) => {
      if (c.authorId !== authorId) {
        participants.add(c.authorId);
      }
    });

    // 3. Project stakeholders (optional: ensure they are in loop)
    if (project) {
      const stakeholders = [
        project.creatorId,
        project.mentorId,
        project.sponsorId,
        project.universityTeamId,
      ].filter((id): id is string => !!id && id !== authorId);
      
      stakeholders.forEach((id) => participants.add(id));
    }

    const participantIds = Array.from(participants);

    if (participantIds.length > 0) {
      const authorName = comment.author.name;
      const title = 'New Comment on Thread';
      const snippet = content.length > 60 ? `${content.substring(0, 57)}...` : content;
      const message = `${authorName} commented on "${thread.title}": "${snippet}"`;

      await notificationService.notifyUsers(
        participantIds,
        title,
        message,
        'THREAD_ACTIVITY'
      );
    }

    res.status(201).json(comment);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to add comment', details: err.message });
  }
};
