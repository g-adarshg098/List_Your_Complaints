import http from 'http';
import app from './app';
import { config } from './config';
import { socketService } from './services/SocketService';

const server = http.createServer(app);

// Initialize socket service
socketService.initialize(server);

server.listen(config.PORT, () => {
  console.log(`==================================================`);
  console.log(`  Notification & Communication System Backend      `);
  console.log(`  Running in ${config.NODE_ENV} mode on port ${config.PORT}  `);
  console.log(`  Health Check: http://localhost:${config.PORT}/health`);
  console.log(`==================================================`);
});
export { server };
