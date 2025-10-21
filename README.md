# PS-AI Learning Assistant

A comprehensive personalized learning platform powered by AI, built with React.js, Node.js, and modern web technologies.

## 🚀 Features

### For Students
- **Personalized Dashboard** - Track learning progress, view performance charts, and monitor achievements
- **Interactive Learning** - Access lessons, quizzes, and educational content with real-time progress tracking
- **AI Tutor Chat** - ChatGPT-style interface for instant help and personalized learning assistance
- **Test Series & Mini-Games** - Educational games including Math Speed Challenge, Word Builder, Memory Master, and more
- **EduCoins System** - Earn rewards for completing lessons and achieving milestones
- **Profile Management** - Customize profile, set learning goals, and track achievements

### For Teachers
- **Analytics Dashboard** - Comprehensive student performance metrics and progress tracking
- **Student Management** - View individual student progress, scores, and engagement
- **Performance Insights** - Subject-wise analytics, completion rates, and learning trends
- **Real-time Monitoring** - Track student activity and identify areas for improvement

## 🛠️ Tech Stack

### Frontend
- **React.js 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing
- **Recharts** - Data visualization and charts
- **Axios** - HTTP client for API communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **SQLite3** - Lightweight database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ps-ai-learning-assistant
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd server
   npm install
   
   # Install frontend dependencies
   cd ../client
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Create environment file for backend
   cd server
   cp .env.example .env
   ```
   
   Edit `server/.env` and set your JWT secret:
   ```
   PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

4. **Start the application**
   ```bash
   # From the root directory
   npm run dev
   ```
   
   This will start both the backend server (port 5000) and frontend development server (port 3000).

### Alternative: Start services separately

```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

## 🎯 Usage

### Getting Started

1. **Access the application** at `http://localhost:3000`
2. **Register a new account** or use the demo credentials:
   - **Student**: `student@example.com` / `student123`
   - **Teacher**: `admin@example.com` / `admin123`

### Student Features

1. **Dashboard** - View learning progress, performance charts, and recent activity
2. **Learning Center** - Browse lessons, take quizzes, and chat with AI tutor
3. **Test Series** - Play educational mini-games and challenges
4. **AI Tutor** - Get instant help with studies through chat interface
5. **Profile** - Manage personal information, goals, and view achievements

### Teacher Features

1. **Analytics Dashboard** - Monitor student performance and progress
2. **Student Management** - View individual student details and progress
3. **Performance Insights** - Analyze subject-wise performance and trends
4. **Real-time Monitoring** - Track student activity and engagement

## 🎨 Design Features

- **Responsive Design** - Mobile-friendly interface that works on all devices
- **Modern UI** - Clean, intuitive design with smooth animations
- **Color Palette** - White, green, and blue gradient theme for educational feel
- **Accessibility** - Keyboard navigation and screen reader support
- **Dark/Light Mode** - Adaptive design that works in various lighting conditions

## 🔧 API Endpoints

### Authentication
- `POST /api/register` - Register new user
- `POST /api/login` - User login
- `GET /api/user/profile` - Get user profile

### Learning
- `GET /api/lessons` - Get all lessons
- `GET /api/lessons/:id` - Get specific lesson
- `GET /api/quizzes/:lessonId` - Get quizzes for lesson
- `POST /api/quizzes/submit` - Submit quiz answers

### Chat
- `GET /api/chat/messages` - Get chat history
- `POST /api/chat/messages` - Send message to AI tutor

### Analytics (Teachers only)
- `GET /api/analytics/students` - Get student performance data
- `GET /api/analytics/progress` - Get learning progress data

## 🗄️ Database Schema

The application uses SQLite3 with the following main tables:
- `users` - User accounts and profiles
- `lessons` - Learning content
- `quizzes` - Quiz questions and answers
- `user_progress` - Learning progress tracking
- `chat_messages` - AI tutor conversation history

## 🚀 Deployment

### Production Build

```bash
# Build frontend
cd client
npm run build

# Start production server
cd ../server
npm start
```

### Environment Variables

For production deployment, ensure you set:
- `NODE_ENV=production`
- `JWT_SECRET` - Strong secret key for JWT tokens
- `PORT` - Server port (default: 5000)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- [ ] Real AI integration (OpenAI API)
- [ ] Video lesson support
- [ ] Mobile app development
- [ ] Advanced analytics and reporting
- [ ] Collaborative learning features
- [ ] Multi-language support
- [ ] Advanced gamification elements

---

**Built with ❤️ for the future of education**

