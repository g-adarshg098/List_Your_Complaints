import { Router } from 'express';
import {
  seedDatabase,
  getUsers,
} from '../controllers/devController';
import {
  createProject,
  getProjects,
  updateProjectProgress,
  addMilestone,
  submitMilestone,
  reviewMilestone,
} from '../controllers/projectController';
import {
  createThread,
  getProjectThreads,
  createComment,
} from '../controllers/threadController';
import {
  createChatRoom,
  getUserChatRooms,
  getRoomMessages,
  sendChatMessage,
} from '../controllers/chatController';
import {
  getNotifications,
  markAsRead,
  markAllAsRead,
} from '../controllers/notificationController';

const router = Router();

// Developer Routes
router.post('/dev/seed', seedDatabase);
router.get('/dev/users', getUsers);

// Projects & Milestones
router.post('/projects', createProject);
router.get('/projects', getProjects);
router.patch('/projects/:id/progress', updateProjectProgress);
router.post('/projects/:id/milestones', addMilestone);
router.post('/milestones/:id/submit', submitMilestone);
router.post('/milestones/:id/review', reviewMilestone);

// Discussion Threads
router.get('/projects/:projectId/threads', getProjectThreads);
router.post('/projects/:projectId/threads', createThread);
router.post('/threads/:threadId/comments', createComment);

// Direct & Group Chats
router.post('/chats', createChatRoom);
router.get('/chats', getUserChatRooms);
router.get('/chats/:id/messages', getRoomMessages);
router.post('/chats/:id/messages', sendChatMessage);

// Notifications
router.get('/notifications', getNotifications);
router.patch('/notifications/:id/read', markAsRead);
router.patch('/notifications/read-all', markAllAsRead);

export default router;
