import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { Message } from '../models/Message';
import { User } from '../models/User';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/messages/:userId
// @desc    Get conversation between current user and another user
// @access  Private
router.get('/:userId', authenticateToken, async (req: any, res: Response) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    // Verify the other user exists
    const otherUser = await User.findById(userId);
    if (!otherUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Get messages between the two users
    const messages = await Message.find({
      $or: [
        { sender: currentUserId, receiver: userId },
        { sender: userId, receiver: currentUserId }
      ]
    })
    .populate('sender', 'username avatar')
    .populate('receiver', 'username avatar')
    .sort({ createdAt: 1 }); // Oldest first

    res.json({
      messages,
      with: {
        id: otherUser._id,
        username: otherUser.username,
        avatar: otherUser.avatar,
        isOnline: otherUser.isOnline,
        lastSeen: otherUser.lastSeen
      }
    });

  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/messages
// @desc    Get all conversations for current user
// @access  Private
router.get('/', authenticateToken, async (req: any, res: Response) => {
  try {
    const currentUserId = req.user._id;

    // Get all unique conversation partners
    const conversations = await Message.aggregate([
      {
        $match: {
          $or: [
            { sender: currentUserId },
            { receiver: currentUserId }
          ]
        }
      },
      {
        $sort: { createdAt: -1 }
      },
      {
        $group: {
          _id: {
            $cond: {
              if: { $eq: ['$sender', currentUserId] },
              then: '$receiver',
              else: '$sender'
            }
          },
          lastMessage: { $first: '$$ROOT' },
          unreadCount: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ['$receiver', currentUserId] },
                    { $eq: ['$status', 'delivered'] }
                  ]
                },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    // Populate user information
    const populatedConversations = await Promise.all(
      conversations.map(async (conv) => {
        const user = await User.findById(conv._id).select('username avatar isOnline lastSeen');
        return {
          user,
          lastMessage: {
            id: conv.lastMessage._id,
            content: conv.lastMessage.content,
            type: conv.lastMessage.type,
            status: conv.lastMessage.status,
            createdAt: conv.lastMessage.createdAt
          },
          unreadCount: conv.unreadCount
        };
      })
    );

    res.json({ conversations: populatedConversations });

  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/messages/mark-read/:messageId
// @desc    Mark a message as read
// @access  Private
router.post('/mark-read/:messageId', authenticateToken, async (req: any, res: Response) => {
  try {
    const { messageId } = req.params;
    const currentUserId = req.user._id;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Verify user is the receiver
    if (message.receiver.toString() !== currentUserId.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    message.status = 'read';
    await message.save();

    res.json({ message: 'Message marked as read' });

  } catch (error) {
    console.error('Mark read error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/messages/:messageId
// @desc    Delete a message
// @access  Private
router.delete('/:messageId', authenticateToken, async (req: any, res: Response) => {
  try {
    const { messageId } = req.params;
    const currentUserId = req.user._id;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Verify user is sender or receiver
    if (message.sender.toString() !== currentUserId.toString() &&
        message.receiver.toString() !== currentUserId.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Message.findByIdAndDelete(messageId);

    res.json({ message: 'Message deleted successfully' });

  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/messages/unread/count
// @desc    Get total unread messages count
// @access  Private
router.get('/unread/count', authenticateToken, async (req: any, res: Response) => {
  try {
    const currentUserId = req.user._id;

    const unreadCount = await Message.countDocuments({
      receiver: currentUserId,
      status: { $in: ['sent', 'delivered'] }
    });

    res.json({ unreadCount });

  } catch (error) {
    console.error('Get unread count error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
