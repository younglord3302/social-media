const mongoose = require('mongoose');

async function createMoreDemoPosts() {
  try {
    await mongoose.connect('mongodb://localhost:27017/socialmedia');

    const User = mongoose.model('User', {
      username: String,
      email: String,
      password: String,
      createdAt: { type: Date, default: Date.now }
    });

    const Post = mongoose.model('Post', {
      content: String,
      author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
      comments: [{
        content: String,
        author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        createdAt: { type: Date, default: Date.now }
      }],
      createdAt: { type: Date, default: Date.now }
    });

    // Get all demo users
    const users = await User.find({
      email: {
        $in: [
          'demo@example.com',
          'alice@example.com',
          'bob@example.com',
          'charlie@example.com',
          'diana@example.com'
        ]
      }
    });

    if (users.length === 0) {
      console.log('No demo users found. Please run create-demo-data.js first.');
      process.exit(1);
    }

    console.log(`Found ${users.length} demo users. Creating more posts...`);

    // More comprehensive demo posts
    const demoPosts = [
      {
        content: 'Just discovered this amazing social platform! The real-time chat feature is incredible. You can see when people are typing and get instant message delivery. The UI is so clean and modern! 🚀✨',
        author: users.find(u => u.email === 'alice@example.com')
      },
      {
        content: 'Working on some exciting new features today. Loving how this platform handles real-time updates with Socket.io. The architecture is really well thought out. 💻🔧',
        author: users.find(u => u.email === 'bob@example.com')
      },
      {
        content: 'Beautiful day for some coding! ☀️ Just implemented a new notifications system with real-time updates. Users can now get instant notifications for likes, comments, and messages. The glassmorphism design looks stunning! 🎨',
        author: users.find(u => u.email === 'charlie@example.com')
      },
      {
        content: 'Real-time chat is the future! 💬 This platform has it all - instant messaging, typing indicators, message status (sent/delivered/read), and online status. Plus the UI is absolutely gorgeous with smooth animations. Love it! ❤️',
        author: users.find(u => u.email === 'diana@example.com')
      },
      {
        content: 'Just added a comprehensive settings page with notification controls, privacy settings, and account management. Users can customize their experience exactly how they want it. The toggle switches are so smooth! ⚙️',
        author: users.find(u => u.email === 'demo@example.com')
      },
      {
        content: 'The social feed is amazing! Clean card-based design with hover animations, user avatars, timestamps, and interactive like/comment buttons. The emoji reactions make it feel so modern and engaging. 📱✨',
        author: users.find(u => u.email === 'alice@example.com')
      },
      {
        content: 'Built with modern tech stack: React + TypeScript frontend, Node.js + Express backend, MongoDB database, and Socket.io for real-time features. The authentication uses JWT tokens for security. 🔒🛡️',
        author: users.find(u => u.email === 'bob@example.com')
      },
      {
        content: 'The profile system is so well designed! User avatars, online/offline status indicators, and clean profile information display. Everything is responsive and works perfectly on mobile devices. 📱👤',
        author: users.find(u => u.email === 'charlie@example.com')
      },
      {
        content: 'Love the notification system! Users get real-time updates for all activities. The notification stats show likes, comments, followers, and messages at a glance. The mark-as-read functionality is super useful. 🔔📊',
        author: users.find(u => u.email === 'diana@example.com')
      },
      {
        content: 'This platform has everything a modern social app needs: user registration/login, real-time messaging, social feed, notifications, settings, and beautiful responsive design. It\'s production-ready! 🎯🚀',
        author: users.find(u => u.email === 'demo@example.com')
      },
      {
        content: 'The chat bubbles are so well designed! Different styles for sent and received messages, timestamps, message status indicators, and smooth animations. It feels just like Facebook Messenger but even more polished. 💬✨',
        author: users.find(u => u.email === 'alice@example.com')
      },
      {
        content: 'Testing the comment system - it\'s expandable, shows user avatars, has timestamps, and works seamlessly. The nested comment structure is perfect for conversations. 💭🗨️',
        author: users.find(u => u.email === 'bob@example.com')
      }
    ];

    // Create posts with time spread
    const now = new Date();
    let postIndex = 0;

    for (const postData of demoPosts) {
      // Check if post already exists
      const existingPost = await Post.findOne({
        content: postData.content,
        author: postData.author._id
      });

      if (!existingPost) {
        const post = new Post({
          content: postData.content,
          author: postData.author._id,
          likes: [],
          comments: [],
          createdAt: new Date(now.getTime() - (postIndex * 30 * 60 * 1000)) // 30 minutes apart
        });
        await post.save();
        console.log(`✓ Created post by ${postData.author.username}: ${postData.content.substring(0, 40)}...`);
        postIndex++;
      } else {
        console.log(`⚠ Post by ${postData.author.username} already exists`);
      }
    }

    // Add some random likes to posts
    const allPosts = await Post.find();
    const userIds = users.map(u => u._id);

    for (const post of allPosts) {
      // Randomly like some posts
      const shouldLike = Math.random() > 0.6; // 40% chance
      if (shouldLike && post.likes.length === 0) {
        const likerId = userIds[Math.floor(Math.random() * userIds.length)];
        if (likerId.toString() !== post.author.toString()) { // Don't like own posts
          post.likes.push(likerId);
          await post.save();
          console.log(`✓ Added like to post by ${users.find(u => u._id.toString() === post.author.toString()).username}`);
        }
      }
    }

    console.log('\n🎉 Demo posts and interactions created successfully!');
    console.log(`Created ${postIndex} new posts with realistic content and interactions.`);
    console.log('Your social feed is now fully populated with engaging content!');

    process.exit(0);
  } catch (error) {
    console.error('Error creating demo posts:', error.message);
    process.exit(1);
  }
}

createMoreDemoPosts();
