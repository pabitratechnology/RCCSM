import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { app } from './app';
import { env } from './config/env';

const server = http.createServer(app);

export const io = new SocketIOServer(server, {
  cors: {
    origin: env.frontendUrl,
    credentials: true,
  },
});

io.on('connection', (socket) => {
  socket.on('join:department', (departmentId: string) => {
    socket.join(`dept:${departmentId}`);
  });
});

server.listen(env.port, () => {
  console.log(`RCCSM ERP Backend running on http://localhost:${env.port}`);
  console.log(`Swagger Docs available at http://localhost:${env.port}/api/docs`);
});
