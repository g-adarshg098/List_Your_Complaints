import { Request, Response } from 'express';
import { prisma } from '../prisma';
import { notificationService } from '../services/NotificationService';

/**
 * Helper to get all stakeholders of a project except a specific user (the actor)
 */
async function getProjectStakeholdersExcept(projectId: string, actorId: string): Promise<string[]> {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
  });

  if (!project) return [];

  const ids = [
    project.creatorId,
    project.mentorId,
    project.sponsorId,
    project.universityTeamId,
  ].filter((id): id is string => !!id && id !== actorId);

  return [...new Set(ids)];
}

export const createProject = async (req: Request, res: Response) => {
  try {
    const { title, description, creatorId, mentorId, sponsorId, universityTeamId } = req.body;

    const project = await prisma.project.create({
      data: {
        title,
        description,
        creatorId,
        mentorId,
        sponsorId,
        universityTeamId,
      },
    });

    // Notify other stakeholders that a new project has been created and they are assigned
    const stakeholders = await getProjectStakeholdersExcept(project.id, creatorId);
    if (stakeholders.length > 0) {
      await notificationService.notifyUsers(
        stakeholders,
        'New Project Assignment',
        `You have been associated with a new project: "${title}"`,
        'PROJECT_PROGRESS'
      );
    }

    res.status(201).json(project);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to create project', details: err.message });
  }
};

export const getProjects = async (req: Request, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      include: {
        creator: true,
        mentor: true,
        sponsor: true,
        universityTeam: true,
        milestones: true,
      },
    });
    res.status(200).json(projects);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to fetch projects', details: err.message });
  }
};

export const updateProjectProgress = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, actorId } = req.body; // actorId is the userId making the update

    const project = await prisma.project.update({
      where: { id },
      data: { status },
    });

    // Notify all other stakeholders about progress update
    const stakeholders = await getProjectStakeholdersExcept(id, actorId);
    if (stakeholders.length > 0) {
      await notificationService.notifyUsers(
        stakeholders,
        'Project Progress Updated',
        `The status of the project "${project.title}" has been updated to ${status}.`,
        'PROJECT_PROGRESS'
      );
    }

    res.status(200).json(project);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to update project progress', details: err.message });
  }
};

export const addMilestone = async (req: Request, res: Response) => {
  try {
    const { id: projectId } = req.params;
    const { title, description, dueDate, actorId } = req.body;

    const milestone = await prisma.milestone.create({
      data: {
        projectId,
        title,
        description,
        dueDate: new Date(dueDate),
      },
    });

    const project = await prisma.project.findUnique({ where: { id: projectId } });

    // Notify stakeholders of the new milestone
    const stakeholders = await getProjectStakeholdersExcept(projectId, actorId);
    if (stakeholders.length > 0) {
      await notificationService.notifyUsers(
        stakeholders,
        'New Milestone Added',
        `A new milestone "${title}" has been added to project "${project?.title}".`,
        'PROJECT_PROGRESS'
      );
    }

    res.status(201).json(milestone);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to add milestone', details: err.message });
  }
};

export const submitMilestone = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { actorId } = req.body; // Citizen/Team submitting

    const milestone = await prisma.milestone.update({
      where: { id },
      data: { status: 'SUBMITTED' },
      include: { project: true },
    });

    // Notify Mentor that a milestone has been submitted for review
    if (milestone.project.mentorId) {
      await notificationService.createNotification(
        milestone.project.mentorId,
        'Milestone Submitted for Review',
        `Milestone "${milestone.title}" of project "${milestone.project.title}" has been submitted and is awaiting your review.`,
        'REVIEW_ACTION'
      );
    }

    res.status(200).json(milestone);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to submit milestone', details: err.message });
  }
};

export const reviewMilestone = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, remarks, actorId } = req.body; // status: 'COMPLETED' or 'REJECTED' (must be reviewed by mentor)

    const milestone = await prisma.milestone.update({
      where: { id },
      data: { status },
      include: { project: true },
    });

    const actor = await prisma.user.findUnique({ where: { id: actorId } });
    const reviewerName = actor ? actor.name : 'A mentor';

    // Stakeholders to notify (e.g. project creator/citizen, university team, industry sponsor)
    const stakeholders = await getProjectStakeholdersExcept(milestone.projectId, actorId);

    const isApproved = status === 'COMPLETED';
    const title = isApproved ? 'Milestone Approved' : 'Milestone Rejected';
    const message = isApproved
      ? `Milestone "${milestone.title}" of project "${milestone.project.title}" has been approved by ${reviewerName}.`
      : `Milestone "${milestone.title}" of project "${milestone.project.title}" has been rejected by ${reviewerName}. Remarks: "${remarks || 'None'}"`;

    const notificationType = isApproved ? 'MILESTONE_COMPLETION' : 'REVIEW_ACTION';

    if (stakeholders.length > 0) {
      await notificationService.notifyUsers(stakeholders, title, message, notificationType);
    }

    res.status(200).json(milestone);
  } catch (err: any) {
    res.status(500).json({ error: 'Failed to review milestone', details: err.message });
  }
};
