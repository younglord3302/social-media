const mongoose = require('mongoose');

async function createDemoComments() {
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

    // Get all demo users and posts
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

    const posts = await Post.find().populate('author').sort({ createdAt: -1 });

    if (users.length === 0 || posts.length === 0) {
      console.log('No demo users or posts found. Please run the data creation scripts first.');
      process.exit(1);
    }

    console.log(`Found ${users.length} users and ${posts.length} posts. Adding comments...`);

    // Demo comments for various posts
    const demoComments = [
      {
        postIndex: 0, // First post (most recent)
        comments: [
          { content: 'This is amazing! The real-time features are exactly what modern social platforms need.', author: users.find(u => u.email === 'bob@example.com') },
          { content: 'Totally agree! The typing indicators make conversations feel so natural.', author: users.find(u => u.email === 'charlie@example.com') },
          { content: 'Can\'t wait to try the chat feature! 🚀', author: users.find(u => u.email === 'diana@example.com') }
        ]
      },
      {
        postIndex: 1,
        comments: [
          { content: 'Socket.io is such a powerful tool for real-time applications. Great choice!', author: users.find(u => u.email === 'alice@example.com') },
          { content: 'The architecture sounds really solid. Love the tech stack decisions.', author: users.find(u => u.email === 'demo@example.com') }
        ]
      },
      {
        postIndex: 2,
        comments: [
          { content: 'The notifications system sounds incredible! Real-time updates are game-changing.', author: users.find(u => u.email === 'diana@example.com') },
          { content: 'Glassmorphism design is so trendy right now. Looks beautiful! ✨', author: users.find(u => u.email === 'alice@example.com') }
        ]
      },
      {
        postIndex: 3,
        comments: [
          { content: 'Message status indicators are such a nice touch. Sent, delivered, read - perfect!', author: users.find(u => u.email === 'bob@example.com') },
          { content: 'The animations must be so smooth. Love the attention to detail! 💬', author: users.find(u => u.email === 'charlie@example.com') }
        ]
      },
      {
        postIndex: 4,
        comments: [
          { content: 'Settings pages are so important for user experience. This looks comprehensive!', author: users.find(u => u.email === 'alice@example.com') },
          { content: 'The toggle switches sound really polished. Great UX design!', author: users.find(u => u.email === 'bob@example.com') }
        ]
      }
    ];

    let totalCommentsAdded = 0;

    for (const commentGroup of demoComments) {
      if (commentGroup.postIndex < posts.length) {
        const post = posts[commentGroup.postIndex];

        for (const commentData of commentGroup.comments) {
          // Check if comment already exists
          const commentExists = post.comments.some(c =>
            c.content === commentData.content &&
            c.author.toString() === commentData.author._id.toString()
          );

          if (!commentExists) {
            post.comments.push({
              content: commentData.content,
              author: commentData.author._id,
              createdAt: new Date(Date.now() - Math.random() * 3600000) // Random time within last hour
            });

            await post.save();
            console.log(`✓ Added comment by ${commentData.author.username} to post by ${post.author.username}`);
            totalCommentsAdded++;
          }
        }
      }
    }

    console.log(`\n🎉 Demo comments created successfully!`);
    console.log(`Added ${totalCommentsAdded} comments to make the social feed more engaging.`);
    console.log('Your posts now have realistic conversations and interactions!');

    process.exit(0);
  } catch (error) {
    console.error('Error creating demo comments:', error.message);
    process.exit(1);
  }
}

createDemoComments();
