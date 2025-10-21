const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database setup
const db = new sqlite3.Database('./database.sqlite');

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'student',
    educoins INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Lessons table
  db.run(`CREATE TABLE IF NOT EXISTS lessons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    difficulty TEXT DEFAULT 'beginner',
    subject TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Quizzes table
  db.run(`CREATE TABLE IF NOT EXISTS quizzes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    lesson_id INTEGER,
    question TEXT NOT NULL,
    options TEXT NOT NULL,
    correct_answer INTEGER NOT NULL,
    points INTEGER DEFAULT 10,
    FOREIGN KEY (lesson_id) REFERENCES lessons (id)
  )`);

  // User progress table
  db.run(`CREATE TABLE IF NOT EXISTS user_progress (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    lesson_id INTEGER,
    quiz_id INTEGER,
    score INTEGER,
    completed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id),
    FOREIGN KEY (lesson_id) REFERENCES lessons (id),
    FOREIGN KEY (quiz_id) REFERENCES quizzes (id)
  )`);

  // AI chat messages table
  db.run(`CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    message TEXT NOT NULL,
    response TEXT,
    is_ai BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Insert sample data
  db.run(`INSERT OR IGNORE INTO users (username, email, password, role, educoins) VALUES 
    ('admin', 'admin@example.com', '${bcrypt.hashSync('admin123', 10)}', 'teacher', 1000),
    ('student1', 'student@example.com', '${bcrypt.hashSync('student123', 10)}', 'student', 500)`);

  db.run(`INSERT OR IGNORE INTO lessons (title, content, difficulty, subject) VALUES 
    ('Introduction to Mathematics', 'Basic mathematical concepts and operations', 'beginner', 'Mathematics'),
    ('Advanced Algebra', 'Complex algebraic equations and functions', 'advanced', 'Mathematics'),
    ('Introduction to Science', 'Basic scientific principles and methods', 'beginner', 'Science'),
    ('Physics Fundamentals', 'Core physics concepts and laws', 'intermediate', 'Science')`);

  db.run(`INSERT OR IGNORE INTO quizzes (lesson_id, question, options, correct_answer, points) VALUES 
    (1, 'What is 2 + 2?', '["3", "4", "5", "6"]', 1, 10),
    (1, 'What is 5 * 3?', '["12", "15", "18", "20"]', 1, 10),
    (2, 'Solve for x: 2x + 5 = 15', '["x = 5", "x = 10", "x = 7.5", "x = 3"]', 0, 15)`);
});

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Auth routes
app.post('/api/register', (req, res) => {
  const { username, email, password, role = 'student' } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  db.run(
    'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
    [username, email, hashedPassword, role],
    function(err) {
      if (err) {
        return res.status(400).json({ message: 'User already exists' });
      }
      
      const token = jwt.sign(
        { id: this.lastID, username, email, role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({ token, user: { id: this.lastID, username, email, role, educoins: 0 } });
    }
  );
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  db.get(
    'SELECT * FROM users WHERE email = ?',
    [email],
    (err, user) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }

      if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({ 
        token, 
        user: { 
          id: user.id, 
          username: user.username, 
          email: user.email, 
          role: user.role, 
          educoins: user.educoins 
        } 
      });
    }
  );
});

// User routes
app.get('/api/user/profile', authenticateToken, (req, res) => {
  db.get(
    'SELECT id, username, email, role, educoins FROM users WHERE id = ?',
    [req.user.id],
    (err, user) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.json(user);
    }
  );
});

// Lessons routes
app.get('/api/lessons', authenticateToken, (req, res) => {
  db.all('SELECT * FROM lessons ORDER BY created_at DESC', (err, lessons) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(lessons);
  });
});

app.get('/api/lessons/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM lessons WHERE id = ?', [id], (err, lesson) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }
    res.json(lesson);
  });
});

// Quizzes routes
app.get('/api/quizzes/:lessonId', authenticateToken, (req, res) => {
  const { lessonId } = req.params;
  db.all(
    'SELECT * FROM quizzes WHERE lesson_id = ?',
    [lessonId],
    (err, quizzes) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.json(quizzes);
    }
  );
});

app.post('/api/quizzes/submit', authenticateToken, (req, res) => {
  const { quizId, selectedAnswer } = req.body;
  
  db.get('SELECT * FROM quizzes WHERE id = ?', [quizId], (err, quiz) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    
    const isCorrect = quiz.correct_answer === selectedAnswer;
    const points = isCorrect ? quiz.points : 0;
    
    // Update user progress
    db.run(
      'INSERT INTO user_progress (user_id, quiz_id, score) VALUES (?, ?, ?)',
      [req.user.id, quizId, points],
      function(err) {
        if (err) {
          return res.status(500).json({ message: 'Database error' });
        }
        
        // Update educoins
        if (isCorrect) {
          db.run(
            'UPDATE users SET educoins = educoins + ? WHERE id = ?',
            [points, req.user.id]
          );
        }
        
        res.json({ isCorrect, points, totalScore: points });
      }
    );
  });
});

// Chat routes
app.get('/api/chat/messages', authenticateToken, (req, res) => {
  db.all(
    'SELECT * FROM chat_messages WHERE user_id = ? ORDER BY created_at ASC',
    [req.user.id],
    (err, messages) => {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      res.json(messages);
    }
  );
});

app.post('/api/chat/messages', authenticateToken, (req, res) => {
  const { message } = req.body;
  
  // Store user message
  db.run(
    'INSERT INTO chat_messages (user_id, message, is_ai) VALUES (?, ?, 0)',
    [req.user.id, message],
    function(err) {
      if (err) {
        return res.status(500).json({ message: 'Database error' });
      }
      
      // Generate AI response (simplified)
      const responses = [
        "That's a great question! Let me help you understand this concept better.",
        "I can see you're thinking deeply about this topic. Here's what I think...",
        "Excellent question! This is a fundamental concept in learning.",
        "I'm here to help! Let me break this down for you step by step.",
        "That's an interesting perspective. Let me provide some additional insights."
      ];
      
      const aiResponse = responses[Math.floor(Math.random() * responses.length)];
      
      // Store AI response
      db.run(
        'INSERT INTO chat_messages (user_id, message, is_ai) VALUES (?, ?, 1)',
        [req.user.id, aiResponse],
        function(err) {
          if (err) {
            return res.status(500).json({ message: 'Database error' });
          }
          
          res.json({ 
            userMessage: { id: this.lastID - 1, message, is_ai: 0 },
            aiResponse: { id: this.lastID, message: aiResponse, is_ai: 1 }
          });
        }
      );
    }
  );
});

// Analytics routes (for teachers)
app.get('/api/analytics/students', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }
  
  db.all(`
    SELECT u.id, u.username, u.email, u.educoins,
           COUNT(up.id) as completed_quizzes,
           AVG(up.score) as average_score
    FROM users u
    LEFT JOIN user_progress up ON u.id = up.user_id
    WHERE u.role = 'student'
    GROUP BY u.id, u.username, u.email, u.educoins
  `, (err, students) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(students);
  });
});

app.get('/api/analytics/progress', authenticateToken, (req, res) => {
  if (req.user.role !== 'teacher') {
    return res.status(403).json({ message: 'Access denied' });
  }
  
  db.all(`
    SELECT DATE(up.completed_at) as date, COUNT(*) as completions
    FROM user_progress up
    WHERE up.completed_at >= date('now', '-30 days')
    GROUP BY DATE(up.completed_at)
    ORDER BY date
  `, (err, progress) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(progress);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

