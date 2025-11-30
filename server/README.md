# Social Media Platform - Backend

Node.js/Express backend for the social media platform with real-time messaging, authentication, and database integration.

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update environment variables in .env
```

### Environment Variables

Create a `.env` file with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/social_media

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d

# CORS
CLIENT_URL=http://localhost:3000

# Socket.io (optional - for production)
SOCKET_CORS_ORIGIN=http://localhost:3000
```

### Running the Server

```bash
# Development (with nodemon)
npm run dev

# Production
npm run build
npm start
```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

#### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user (protected)

#### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post (protected)
- `GET /api/posts/:id` - Get post by ID
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)

#### Messages
- `GET /api/messages` - Get user messages (protected)
- `POST /api/messages` - Send message (protected)
- `PUT /api/messages/:id/read` - Mark message as read (protected)

## 🚀 Deployment

### Heroku

1. **Create Heroku App**
   ```bash
   heroku create your-app-name
   ```

2. **Set Environment Variables**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set MONGODB_URI=your_mongodb_atlas_uri
   heroku config:set JWT_SECRET=your_jwt_secret
   heroku config:set CLIENT_URL=https://your-frontend-domain.netlify.app
   ```

3. **Deploy**
   ```bash
   git push heroku main
   ```

### Railway

1. **Connect Repository**
   - Go to Railway.app and create new project
   - Connect your GitHub repository

2. **Environment Variables**
   Set the same environment variables as above in Railway dashboard

3. **Deploy**
   Railway will automatically deploy on git push

### Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel --prod
   ```

3. **Set Environment Variables**
   Use Vercel dashboard or CLI to set environment variables

### DigitalOcean App Platform

1. **Create App Spec** (`app.yaml`)
   ```yaml
   name: social-media-backend
   services:
   - name: api
     source_dir: server
     github:
       repo: yourusername/social-media-platform
       branch: main
       deploy_on_push: true
     run_command: npm start
     environment_slug: node-js
     instance_count: 1
     instance_size_slug: basic-xxs
     envs:
     - key: NODE_ENV
       value: production
     - key: MONGODB_URI
       value: ${MONGODB_URI}
       type: SECRET
     - key: JWT_SECRET
       value: ${JWT_SECRET}
       type: SECRET
     - key: CLIENT_URL
       value: ${CLIENT_URL}
       type: SECRET
   ```

2. **Deploy**
   Push to GitHub, DigitalOcean will auto-deploy

## 🗄️ Database Setup

### Local MongoDB
```bash
# Install MongoDB locally
# macOS
brew install mongodb-community

# Ubuntu
sudo apt-get install mongodb

# Start MongoDB
mongod
```

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create cluster and database
3. Get connection string
4. Whitelist IP addresses
5. Update MONGODB_URI in environment variables

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run with coverage
npm run test:coverage
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server with nodemon
- `npm run build` - Compile TypeScript
- `npm start` - Start production server
- `npm test` - Run tests

### Project Structure
```
server/
├── src/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Custom middleware
│   ├── models/         # Mongoose models
│   ├── routes/         # API routes
│   ├── utils/          # Utility functions
│   └── server.ts       # Express server setup
├── create-demo-*.js    # Demo data scripts
├── package.json
└── tsconfig.json
```

## 🔒 Security

- Passwords hashed with bcryptjs
- JWT authentication
- Input validation with express-validator
- CORS enabled
- Helmet for security headers

## 📝 API Documentation

For detailed API documentation, see the main project README.md.

## 🤝 Contributing

See the main project CONTRIBUTING.md file.

## 📄 License

This project is licensed under the ISC License.
