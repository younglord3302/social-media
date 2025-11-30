# Social Media Platform

A modern, full-stack social media application built with React, TypeScript, Node.js, and Express. Features real-time messaging, user authentication, post creation, and a responsive UI with Tailwind CSS.

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication system
- **Real-time Messaging**: Socket.io-powered instant messaging
- **Post Management**: Create, read, update, and delete posts
- **User Profiles**: Comprehensive user profile management
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **RESTful API**: Well-documented backend API with Express.js
- **Database Integration**: MongoDB with Mongoose ODM
- **Security**: Helmet, CORS, input validation with express-validator

## 🏗️ Architecture

```
social-media-platform/
├── client/                 # React/TypeScript frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts (Auth, etc.)
│   │   ├── services/       # API and socket services
│   │   ├── pages/          # Application pages
│   │   └── utils/          # Frontend utilities
│   ├── public/             # Static assets
│   └── package.json
├── server/                 # Node.js/Express backend
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Backend utilities
│   │   └── server.ts       # Express server setup
│   ├── create-demo-*.js    # Demo data scripts
│   └── package.json
└── package.json           # Root workspace config
```

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Socket.io-client** - Real-time communication
- **React Router** - Client-side routing

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **Socket.io** - Real-time communication
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)
- Git

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/younglord3302/social-media.git
cd social-media
```

### Installation

1. **Install root dependencies:**
   ```bash
   npm install
   ```

2. **Install client dependencies:**
   ```bash
   cd client
   npm install
   cd ..
   ```

3. **Install server dependencies:**
   ```bash
   cd server
   npm install
   cd ..
   ```

### Environment Setup

1. **Client Environment:**
   ```bash
   cd client
   cp .env.example .env.local
   ```
   Update the environment variables in `.env.local`

2. **Server Environment:**
   ```bash
   cd server
   cp .env.example .env
   ```
   Update the environment variables in `.env`

### Database Setup

1. Set up MongoDB locally or use a cloud service (MongoDB Atlas)
2. Update the `MONGODB_URI` in `server/.env`
3. Run demo data scripts (optional):
   ```bash
   cd server
   node create-demo-data.js
   node create-demo-messages.js
   node create-demo-posts.js
   node create-demo-comments.js
   ```

### Running the Application

1. **Start the backend server:**
   ```bash
   npm run server
   ```

2. **Start the frontend (in a new terminal):**
   ```bash
   npm run client
   ```

3. **Or start both simultaneously:**
   ```bash
   npm run dev
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📱 Usage

### Authentication
- Register a new account or login with existing credentials
- JWT tokens are stored securely in localStorage

### Features
- **Dashboard**: View all posts and user activity
- **Profile**: Manage your profile information
- **Chat**: Real-time messaging with other users
- **Posts**: Create, edit, and delete posts
- **Settings**: Customize your preferences

## 🔧 Available Scripts

### Root Scripts
- `npm run dev` - Start both client and server in development mode
- `npm run client` - Start only the client
- `npm run server` - Start only the server
- `npm run build` - Build both client and server for production
- `npm run build:client` - Build only the client
- `npm run build:server` - Build only the server
- `npm run start` - Start the production server
- `npm run test` - Run tests for both client and server
- `npm run test:client` - Run client tests
- `npm run test:server` - Run server tests

### Client Scripts
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Server Scripts
- `npm run dev` - Start with nodemon (development)
- `npm run build` - Compile TypeScript
- `npm start` - Start production server
- `npm test` - Run tests

## 🚀 Deployment

### Frontend (Netlify)
1. Build the client: `cd client && npm run build`
2. Deploy the `client/build` folder to Netlify
3. Set environment variables in Netlify dashboard

### Backend (Heroku/Railway/Vercel)
1. Build the server: `cd server && npm run build`
2. Deploy the `server/dist` folder
3. Set environment variables and MongoDB connection

See `server/README.md` for detailed deployment instructions.

## 🤝 Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## 📝 API Documentation

The backend provides a RESTful API with the following endpoints:

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user info

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `GET /api/posts/:id` - Get post by ID
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

### Messages
- `GET /api/messages` - Get user messages
- `POST /api/messages` - Send message
- `PUT /api/messages/:id/read` - Mark message as read

## 🔒 Security

- Passwords are hashed using bcryptjs
- JWT authentication
- Input validation with express-validator
- CORS enabled for cross-origin requests
- Helmet for security headers
- Rate limiting implemented

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- Your Name - Initial development

## 🙏 Acknowledgments

- React team for the amazing frontend framework
- Express.js team for the robust backend framework
- MongoDB team for the flexible database
- Socket.io team for real-time communication
- All contributors and the open-source community

---

⭐ **Star this repository** if you find it helpful!
