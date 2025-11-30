const mongoose = require('mongoose');

async function createDemoMessages() {
  try {
    await mongoose.connect('mongodb://localhost:27017/socialmedia');

    const User = mongoose.model('User', {
      username: String,
      email: String,
      password: String,
      createdAt: { type: Date, default: Date.now }
    });

    const Message = mongoose.model('Message', {
      content: String,
      sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      status: { type: String, enum: ['sent', 'delivered', 'read'], default: 'sent' },
      createdAt: { type: Date, default: Date.now }
    });

    // Get demo users
    const demoUser = await User.findOne({ email: 'demo@example.com' });
    const alice = await User.findOne({ email: 'alice@example.com' });
    const bob = await User.findOne({ email: 'bob@example.com' });

    if (!demoUser || !alice || !bob) {
      console.log('Demo users not found. Please run create-demo-data.js first.');
      process.exit(1);
    }

    console.log('Creating demo messages...');

    // Messages between demoUser and Alice
    const messages1 = [
      { content: 'Hey Alice! How are you?', sender: demoUser._id, receiver: alice._id },
      { content: 'Hi! I\'m doing great, thanks! How about you?', sender: alice._id, receiver: demoUser._id },
      { content: 'Pretty good! Just testing out this new social platform.', sender: demoUser._id, receiver: alice._id },
      { content: 'It looks amazing! The UI is so clean and modern.', sender: alice._id, receiver: demoUser._id },
      { content: 'Thanks! I built it myself. Real-time chat with Socket.io!', sender: demoUser._id, receiver: alice._id },
    ];

    // Messages between demoUser and Bob
    const messages2 = [
      { content: 'Hello Bob! Welcome to the platform!', sender: demoUser._id, receiver: bob._id },
      { content: 'Thanks! This place looks awesome.', sender: bob._id, receiver: demoUser._id },
      { content: 'Have you tried the chat feature yet?', sender: demoUser._id, receiver: bob._id },
      { content: 'Not yet, but I\'m excited to! Love the design.', sender: bob._id, receiver: demoUser._id },
    ];

    // Create messages with some time spread
    const now = new Date();
    let messageIndex = 0;

    for (const msgData of [...messages1, ...messages2]) {
      const message = new Message({
        content: msgData.content,
        sender: msgData.sender,
        receiver: msgData.receiver,
        status: 'read', // Mark as read for demo
        createdAt: new Date(now.getTime() - (messageIndex * 5 * 60 * 1000)) // 5 minutes apart
      });
      await message.save();
      console.log('✓ Created message:', msgData.content.substring(0, 30) + '...');
      messageIndex++;
    }

    console.log('\n🎉 Demo messages created successfully!');
    console.log('You can now chat with Alice and Bob using the demo accounts.');

    process.exit(0);
  } catch (error) {
    console.error('Error creating demo messages:', error.message);
    process.exit(1);
  }
}

createDemoMessages();
