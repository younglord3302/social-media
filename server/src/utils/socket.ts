import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { Message } from '../models/Message';

interface AuthenticatedSocket extends Socket {
  userId?: string;
  username?: string;
}

interface MessageData {
  to: string;
  content: string;
  type?: 'text' | 'image' | 'file';
}

interface JoinRoomData {
  userId: string;
}

const onlineUsers = new Map<string, string>(); // userId -> socketId

export const initializeSocket = (io: Server) => {
  io.use(async (socket: AuthenticatedSocket, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error('Authentication token required'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
      const user = await User.findById(decoded.userId);

      if (!user) {
        return next(new Error('User not found'));
      }

      socket.userId = user._id.toString();
      socket.username = user.username;
      next();
    } catch (error) {
      next(new Error('Authentication failed'));
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    console.log(`User connected: ${socket.username} (${socket.userId})`);

    // Handle user joining
    socket.on('join', (data: JoinRoomData) => {
      if (socket.userId) {
        onlineUsers.set(socket.userId, socket.id);
        socket.join(socket.userId);
        io.emit('user_online', { userId: socket.userId, username: socket.username });
      }
    });

    // Handle private messages
    socket.on('private_message', async (data: MessageData) => {
      try {
        const { to, content, type = 'text' } = data;

        if (!socket.userId) return;

        // Save message to database
        const message = new Message({
          sender: socket.userId,
          receiver: to,
          content,
          type,
          status: 'sent'
        });

        await message.save();

        // Populate sender info
        await message.populate('sender', 'username avatar');
        await message.populate('receiver', 'username avatar');

        // Send to recipient if online
        const recipientSocketId = onlineUsers.get(to);
        if (recipientSocketId) {
          io.to(recipientSocketId).emit('private_message', message);
          // Update message status to delivered
          message.status = 'delivered';
          await message.save();
        }

        // Send confirmation to sender
        socket.emit('message_sent', message);

      } catch (error) {
        console.error('Error sending message:', error);
        socket.emit('message_error', { error: 'Failed to send message' });
      }
    });

    // Handle typing indicators
    socket.on('typing_start', (data: { to: string }) => {
      const recipientSocketId = onlineUsers.get(data.to);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('typing_start', {
          from: socket.userId,
          username: socket.username
        });
      }
    });

    socket.on('typing_stop', (data: { to: string }) => {
      const recipientSocketId = onlineUsers.get(data.to);
      if (recipientSocketId) {
        io.to(recipientSocketId).emit('typing_stop', {
          from: socket.userId
        });
      }
    });

    // Handle message read status
    socket.on('mark_as_read', async (data: { messageId: string }) => {
      try {
        const message = await Message.findById(data.messageId);
        if (message && message.receiver.toString() === socket.userId) {
          message.status = 'read';
          await message.save();

          // Notify sender that message was read
          const senderSocketId = onlineUsers.get(message.sender.toString());
          if (senderSocketId) {
            io.to(senderSocketId).emit('message_read', {
              messageId: message._id,
              readAt: new Date()
            });
          }
        }
      } catch (error) {
        console.error('Error marking message as read:', error);
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      if (socket.userId) {
        onlineUsers.delete(socket.userId);
        io.emit('user_offline', { userId: socket.userId });
        console.log(`User disconnected: ${socket.username} (${socket.userId})`);
      }
    });
  });
};
