const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

async function createDemoUsers() {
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

    // Demo users to create
    const demoUsers = [
      { username: 'AliceJohnson', email: 'alice@example.com', password: 'demo123' },
      { username: 'BobSmith', email: 'bob@example.com', password: 'demo123' },
      { username: 'CharlieBrown', email: 'charlie@example.com', password: 'demo123' },
      { username: 'DianaPrince', email: 'diana@example.com', password: 'demo123' }
    ];

    console.log('Creating demo users and content...');

    // Create users
    const createdUsers = [];
    for (const userData of demoUsers) {
      const existingUser = await User.findOne({ email: userData.email });
      if (!existingUser) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        const user = new User({
          username: userData.username,
          email: userData.email,
          password: hashedPassword
        });
        await user.save();
        createdUsers.push(user);
        console.log('✓ Created user:', userData.username);
      } else {
        createdUsers.push(existingUser);
        console.log('⚠ User already exists:', userData.username);
      }
    }

    // Create demo posts
    const demoPosts = [
      { content: 'Just built an amazing social media app! 🚀 Check it out!', author: createdUsers[0] },
      { content: 'Hello everyone! Excited to be part of this community. What are your favorite tech stacks?', author: createdUsers[1] },
      { content: 'Beautiful day for some coding! ☀️ Working on some exciting new features.', author: createdUsers[2] },
      { content: 'Real-time chat is the future! 💬 Loving how instant communication works.', author: createdUsers[3] },
      { content: 'Just discovered this awesome social platform. The UI is stunning! ✨', author: createdUsers[0] }
    ];

    for (const postData of demoPosts) {
      const post = new Post({
        content: postData.content,
        author: postData.author._id,
        likes: [],
        comments: []
      });
      await post.save();
      console.log('✓ Created post by:', postData.author.username);
    }

    console.log('\n🎉 Demo users and content created successfully!');
    console.log('\n📋 Available demo accounts:');
    console.log('1. demo@example.com / demo123 (DemoUser)');
    console.log('2. alice@example.com / demo123 (AliceJohnson)');
    console.log('3. bob@example.com / demo123 (BobSmith)');
    console.log('4. charlie@example.com / demo123 (CharlieBrown)');
    console.log('5. diana@example.com / demo123 (DianaPrince)');

    process.exit(0);
  } catch (error) {
    console.error('Error creating demo data:', error.message);
    process.exit(1);
  }
}

createDemoUsers();
