import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';

import authRoutes from './routes/AuthRoutes.js';
import messageRoutes from './routes/MessageRoutes.js';

import { server } from 'socket.io';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/messages", messageRoutes);

const users = {};

io.on("connection", (socket) => {
  console.log("User Connected");

  socket.on("join", (userId) => {
    users[userId] = socket.id;
    io.emit("userOnline", userId)
  });

  socket.on("typing", (receiverId) => {
    const socketId = users[receiverId];
    if (socketId) {
      io.to(socketId).emit("typing");
    }
  });

  socket.on("sendMessage", (data) => {
    const {
      receiverId,
      message,
    } = data;

    const receiverSocket =
      users[receiverId];

    if (receiverSocket) {
      io.to(receiverSocket)
      .emit(
        "receiveMessage",
        message
      );
    }
  });

  socket.on("disconnect", () => console.log("Disconnected"));
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => console.log(`Server running on ${PORT}`));