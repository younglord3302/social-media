import express, { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { User } from '../models/User';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

// @route   GET /api/users/search
// @desc    Search users by username
// @access  Private
router.get('/search', authenticateToken, async (req: any, res: Response) => {
  try {
    const { q } = req.query;
    const currentUserId = req.user._id;

    if (!q || typeof q !== 'string') {
      return res.status(400).json({ message: 'Search query required' });
    }

    const users = await User.find({
      username: { $regex: q, $options: 'i' },
      _id: { $ne: currentUserId } // Exclude current user
    })
    .select('username avatar bio isOnline lastSeen')
    .limit(20);

    res.json({ users });

  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/:userId
// @desc    Get user profile
// @access  Private
router.get('/:userId', authenticateToken, async (req: any, res: Response) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId)
      .select('username email avatar bio isOnline lastSeen friends createdAt')
      .populate('friends', 'username avatar isOnline');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', [
  authenticateToken,
  body('username')
    .optional()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username can only contain letters, numbers, and underscores'),
  body('bio')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Bio must be less than 500 characters'),
  body('avatar')
    .optional()
    .isURL()
    .withMessage('Avatar must be a valid URL')
], async (req: any, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, bio, avatar } = req.body;
    const userId = req.user._id;

    // Check if username is taken (if updating username)
    if (username && username !== req.user.username) {
      const existingUser = await User.findOne({
        username,
        _id: { $ne: userId }
      });
      if (existingUser) {
        return res.status(400).json({ message: 'Username already taken' });
      }
    }

    const updateData: any = {};
    if (username) updateData.username = username;
    if (bio !== undefined) updateData.bio = bio;
    if (avatar !== undefined) updateData.avatar = avatar;

    const user = await User.findByIdAndUpdate(
      userId,
      updateData,
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        bio: user.bio,
        isOnline: user.isOnline,
        lastSeen: user.lastSeen
      }
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/users/friends/:userId
// @desc    Add friend
// @access  Private
router.post('/friends/:userId', authenticateToken, async (req: any, res: Response) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    if (userId === currentUserId.toString()) {
      return res.status(400).json({ message: 'Cannot add yourself as friend' });
    }

    const friend = await User.findById(userId);
    if (!friend) {
      return res.status(404).json({ message: 'User not found' });
    }

    const currentUser = await User.findById(currentUserId);
    if (!currentUser) {
      return res.status(404).json({ message: 'Current user not found' });
    }

    // Check if already friends
    if (currentUser.friends.includes(userId as any)) {
      return res.status(400).json({ message: 'Already friends' });
    }

    // Add friend
    currentUser.friends.push(userId as any);
    await currentUser.save();

    res.json({ message: 'Friend added successfully' });

  } catch (error) {
    console.error('Add friend error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/users/friends/:userId
// @desc    Remove friend
// @access  Private
router.delete('/friends/:userId', authenticateToken, async (req: any, res: Response) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    const currentUser = await User.findById(currentUserId);
    if (!currentUser) {
      return res.status(404).json({ message: 'Current user not found' });
    }

    // Remove friend
    currentUser.friends = currentUser.friends.filter(
      (friendId) => friendId.toString() !== userId
    );
    await currentUser.save();

    res.json({ message: 'Friend removed successfully' });

  } catch (error) {
    console.error('Remove friend error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/friends
// @desc    Get friends list
// @access  Private
router.get('/friends/list', authenticateToken, async (req: any, res: Response) => {
  try {
    const currentUserId = req.user._id;

    const user = await User.findById(currentUserId)
      .populate('friends', 'username avatar isOnline lastSeen bio');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ friends: user.friends });

  } catch (error) {
    console.error('Get friends error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
