const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});
const cors = require('cors');

app.use(cors());
app.use(express.static('.'));

const rooms = new Map();

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-room', ({ roomId, userId, userName }) => {
    socket.join(roomId);

    if (!rooms.has(roomId)) {
      rooms.set(roomId, new Map());
    }

    const room = rooms.get(roomId);
    room.set(userId, { socketId: socket.id, userName });

    // Notify others in the room
    socket.to(roomId).emit('user-connected', { userId, userName });

    // Send list of existing users to the new user
    const existingUsers = Array.from(room.entries())
      .filter(([id]) => id !== userId)
      .map(([id, data]) => ({ userId: id, userName: data.userName }));

    socket.emit('existing-users', existingUsers);

    console.log(`User ${userId} (${userName}) joined room ${roomId}`);
  });

  socket.on('signal', ({ to, from, signal, type }) => {
    io.to(to).emit('signal', { from, signal, type });
  });

  socket.on('media-status', ({ roomId, userId, status }) => {
    socket.to(roomId).emit('media-status', { userId, status });
  });

  socket.on('hand-raise', ({ roomId, userId, isRaised }) => {
    socket.to(roomId).emit('hand-raise', { userId, isRaised });
  });

  socket.on('leave-room', ({ roomId, userId }) => {
    socket.leave(roomId);

    if (rooms.has(roomId)) {
      const room = rooms.get(roomId);
      room.delete(userId);

      if (room.size === 0) {
        rooms.delete(roomId);
      }
    }

    socket.to(roomId).emit('user-disconnected', userId);
    console.log(`User ${userId} left room ${roomId}`);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);

    // Clean up user from all rooms
    rooms.forEach((room, roomId) => {
      room.forEach((data, userId) => {
        if (data.socketId === socket.id) {
          room.delete(userId);
          socket.to(roomId).emit('user-disconnected', userId);
        }
      });

      if (room.size === 0) {
        rooms.delete(roomId);
      }
    });
  });
});

const PORT = process.env.PORT || 8080;
http.listen(PORT, () => {
  console.log(`Signaling server running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} in your browser`);
});
