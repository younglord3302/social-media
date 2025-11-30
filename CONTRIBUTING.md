# Contributing to Social Media Platform

Thank you for your interest in contributing to the Social Media Platform! We welcome contributions from the community. Please read this document to understand how you can contribute effectively.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Coding Standards](#coding-standards)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Reporting Issues](#reporting-issues)

## 🤝 Code of Conduct

This project follows a code of conduct to ensure a welcoming environment for all contributors. By participating, you agree to:

- Be respectful and inclusive
- Focus on constructive feedback
- Accept responsibility for mistakes
- Show empathy towards other contributors
- Help create a positive community

## 🚀 How to Contribute

### Types of Contributions

- **🐛 Bug Reports**: Report bugs using GitHub issues
- **✨ Feature Requests**: Suggest new features
- **🔧 Code Contributions**: Submit pull requests with fixes or improvements
- **📚 Documentation**: Improve documentation, tutorials, or examples
- **🎨 UI/UX Improvements**: Enhance user interface and experience
- **🧪 Testing**: Add or improve tests

## 🛠️ Development Setup

### Prerequisites

- Node.js 16 or higher
- npm 7 or higher
- MongoDB (local or Atlas)
- Git

### Local Development

1. **Fork and Clone**
   ```bash
   git clone https://github.com/yourusername/social-media-platform.git
   cd social-media-platform
   ```

2. **Install Dependencies**
   ```bash
   npm install
   npm run install:client
   npm run install:server
   ```

3. **Environment Setup**
   ```bash
   # Client environment
   cd client
   cp .env.example .env.local

   # Server environment
   cd ../server
   cp .env.example .env
   ```

4. **Database Setup**
   - Set up MongoDB locally or use MongoDB Atlas
   - Update `MONGODB_URI` in `server/.env`

5. **Start Development Servers**
   ```bash
   # From root directory
   npm run dev
   ```

## 🏗️ Project Structure

```
social-media-platform/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts
│   │   ├── services/       # API and socket services
│   │   ├── pages/          # Application pages
│   │   └── utils/          # Frontend utilities
│   └── public/             # Static assets
├── server/                 # Node.js backend
│   ├── src/
│   │   ├── controllers/    # Route handlers
│   │   ├── middleware/     # Custom middleware
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # Backend utilities
│   │   └── server.ts       # Express server setup
│   └── create-demo-*.js    # Demo data scripts
├── .github/                # GitHub configuration
└── docs/                   # Documentation
```

## 💻 Coding Standards

### General Guidelines

- Write clear, readable, and maintainable code
- Follow consistent naming conventions
- Add comments for complex logic
- Keep functions small and focused
- Use meaningful variable and function names

### Frontend (React/TypeScript)

- Use TypeScript for type safety
- Follow React best practices and hooks
- Use functional components with hooks
- Implement proper error boundaries
- Follow component composition patterns

### Backend (Node.js/TypeScript)

- Use async/await for asynchronous operations
- Implement proper error handling
- Validate inputs using express-validator
- Follow RESTful API conventions
- Use proper HTTP status codes

### Code Style

- Use ESLint and Prettier for code formatting
- Follow the existing code style in the project
- Use 2 spaces for indentation
- Use single quotes for strings (except JSX)
- Add semicolons

## 🧪 Testing

### Frontend Testing

```bash
cd client
npm test
```

### Backend Testing

```bash
cd server
npm test
```

### Testing Guidelines

- Write tests for new features
- Ensure all tests pass before submitting PR
- Include both unit and integration tests
- Test edge cases and error conditions
- Use descriptive test names

## 📝 Submitting Changes

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/issue-number-description
```

### 2. Make Changes

- Make small, focused commits
- Write clear commit messages
- Test your changes thoroughly

### 3. Commit Guidelines

Follow conventional commit format:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Test additions/changes
- `chore`: Maintenance tasks

Examples:
```
feat(auth): add password reset functionality
fix(ui): resolve mobile navigation issue
docs(api): update authentication endpoints
```

### 4. Submit Pull Request

1. Push your branch to GitHub
2. Create a pull request with a clear title and description
3. Reference any related issues
4. Request review from maintainers

### Pull Request Template

Please use the following template for pull requests:

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] All tests pass
- [ ] Added new tests
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots of UI changes

## Checklist
- [ ] Code follows project standards
- [ ] Tests are included
- [ ] Documentation is updated
- [ ] No linting errors
```

## 🐛 Reporting Issues

### Bug Reports

When reporting bugs, please include:

- **Clear title** describing the issue
- **Steps to reproduce** the problem
- **Expected behavior** vs. actual behavior
- **Environment details** (OS, browser, Node version)
- **Screenshots** if applicable
- **Console errors** or logs

### Feature Requests

For feature requests, please include:

- **Clear description** of the proposed feature
- **Use case** or problem it solves
- **Mockups or examples** if applicable
- **Acceptance criteria**

## 🔄 Development Workflow

1. **Choose an issue** from the GitHub issues or create one
2. **Assign yourself** to the issue
3. **Create a feature branch** from `develop` or `main`
4. **Implement the feature** with tests
5. **Run the full test suite** to ensure nothing breaks
6. **Update documentation** if needed
7. **Submit a pull request** with a clear description
8. **Address review feedback** and make necessary changes
9. **Merge** once approved

## 📚 Resources

- [React Documentation](https://reactjs.org/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Socket.io Documentation](https://socket.io/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📞 Getting Help

If you need help or have questions:

1. Check the [documentation](README.md)
2. Search existing [GitHub issues](https://github.com/yourusername/social-media-platform/issues)
3. Ask in [GitHub Discussions](https://github.com/yourusername/social-media-platform/discussions)
4. Contact the maintainers

## 🎉 Recognition

Contributors will be recognized in:
- Repository contributors list
- Release notes
- Project documentation

Thank you for contributing to the Social Media Platform! 🚀
