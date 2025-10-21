import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Play, 
  CheckCircle, 
  Clock, 
  Star,
  MessageCircle,
  Search,
  Filter,
  Award,
  Target
} from 'lucide-react';

const Learning = () => {
  const [lessons, setLessons] = useState([]);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [showChat, setShowChat] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading lessons
    setTimeout(() => {
      setLessons([
        {
          id: 1,
          title: 'Introduction to Mathematics',
          content: 'Learn the fundamental concepts of mathematics including basic operations, number theory, and problem-solving techniques.',
          difficulty: 'beginner',
          subject: 'Mathematics',
          duration: '45 min',
          completed: true,
          progress: 100
        },
        {
          id: 2,
          title: 'Advanced Algebra',
          content: 'Dive deep into algebraic expressions, equations, and functions. Master complex problem-solving strategies.',
          difficulty: 'advanced',
          subject: 'Mathematics',
          duration: '60 min',
          completed: false,
          progress: 65
        },
        {
          id: 3,
          title: 'Introduction to Science',
          content: 'Explore the scientific method, basic physics, chemistry, and biology concepts.',
          difficulty: 'beginner',
          subject: 'Science',
          duration: '50 min',
          completed: true,
          progress: 100
        },
        {
          id: 4,
          title: 'Physics Fundamentals',
          content: 'Understand core physics principles including mechanics, thermodynamics, and wave theory.',
          difficulty: 'intermediate',
          subject: 'Science',
          duration: '75 min',
          completed: false,
          progress: 30
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredLessons = lessons.filter(lesson => {
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || lesson.difficulty === filter;
    return matchesSearch && matchesFilter;
  });

  const handleLessonClick = (lesson) => {
    setSelectedLesson(lesson);
    setShowQuiz(false);
    setShowChat(false);
  };

  const handleStartQuiz = () => {
    // Simulate quiz data
    setQuizzes([
      {
        id: 1,
        question: 'What is 2 + 2?',
        options: ['3', '4', '5', '6'],
        correct: 1
      },
      {
        id: 2,
        question: 'What is 5 * 3?',
        options: ['12', '15', '18', '20'],
        correct: 1
      },
      {
        id: 3,
        question: 'Solve for x: 2x + 5 = 15',
        options: ['x = 5', 'x = 10', 'x = 7.5', 'x = 3'],
        correct: 0
      }
    ]);
    setShowQuiz(true);
    setCurrentQuiz(0);
    setSelectedAnswer(null);
    setQuizScore(0);
  };

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === quizzes[currentQuiz].correct) {
      setQuizScore(quizScore + 1);
    }
    
    if (currentQuiz < quizzes.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
      setSelectedAnswer(null);
    } else {
      // Quiz completed
      setShowQuiz(false);
      setSelectedLesson(null);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
            Learning Center
          </h1>
          <p className="text-gray-600 text-lg">
            Explore lessons, take quizzes, and enhance your knowledge
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search lessons..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Levels</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <button
              onClick={() => setShowChat(!showChat)}
              className={`btn-primary flex items-center ${showChat ? 'bg-red-500 hover:bg-red-600' : ''}`}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {showChat ? 'Close Chat' : 'AI Tutor'}
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lessons List */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4"
            >
              {filteredLessons.map((lesson, index) => (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  whileHover={{ y: -2 }}
                  className={`card cursor-pointer transition-all duration-200 ${
                    selectedLesson?.id === lesson.id ? 'ring-2 ring-blue-500' : 'hover:shadow-lg'
                  }`}
                  onClick={() => handleLessonClick(lesson)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <BookOpen className="w-5 h-5 text-blue-500 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {lesson.title}
                        </h3>
                        {lesson.completed && (
                          <CheckCircle className="w-5 h-5 text-green-500 ml-2" />
                        )}
                      </div>
                      <p className="text-gray-600 mb-3">{lesson.content}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className={`px-2 py-1 rounded-full ${getDifficultyColor(lesson.difficulty)}`}>
                          {lesson.difficulty}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {lesson.duration}
                        </span>
                        <span className="flex items-center">
                          <Target className="w-4 h-4 mr-1" />
                          {lesson.subject}
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {lesson.progress}%
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${lesson.progress}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Lesson Details / Quiz / Chat */}
          <div className="lg:col-span-1">
            {showChat ? (
              <AITutorChat />
            ) : selectedLesson ? (
              <LessonDetails 
                lesson={selectedLesson} 
                onStartQuiz={handleStartQuiz}
                onClose={() => setSelectedLesson(null)}
              />
            ) : showQuiz ? (
              <QuizInterface
                quiz={quizzes[currentQuiz]}
                currentQuestion={currentQuiz + 1}
                totalQuestions={quizzes.length}
                selectedAnswer={selectedAnswer}
                onAnswerSelect={handleAnswerSelect}
                onNext={handleNextQuestion}
                onClose={() => setShowQuiz(false)}
              />
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="card text-center"
              >
                <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Select a Lesson
                </h3>
                <p className="text-gray-600">
                  Choose a lesson from the list to view details and start learning
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const LessonDetails = ({ lesson, onStartQuiz, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">Lesson Details</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          ×
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-medium text-gray-900 mb-2">{lesson.title}</h4>
          <p className="text-gray-600 text-sm">{lesson.content}</p>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Progress</span>
            <span className="font-medium">{lesson.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
              style={{ width: `${lesson.progress}%` }}
            />
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {lesson.duration}
          </span>
          <span className="flex items-center">
            <Target className="w-4 h-4 mr-1" />
            {lesson.subject}
          </span>
        </div>
        
        <div className="pt-4 border-t">
          <button
            onClick={onStartQuiz}
            className="w-full btn-primary flex items-center justify-center"
          >
            <Play className="w-5 h-5 mr-2" />
            Start Quiz
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const QuizInterface = ({ quiz, currentQuestion, totalQuestions, selectedAnswer, onAnswerSelect, onNext, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900">Quiz</h3>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          ×
        </button>
      </div>
      
      <div className="space-y-4">
        <div className="text-sm text-gray-500">
          Question {currentQuestion} of {totalQuestions}
        </div>
        
        <h4 className="text-lg font-medium text-gray-900">
          {quiz.question}
        </h4>
        
        <div className="space-y-2">
          {quiz.options.map((option, index) => (
            <button
              key={index}
              onClick={() => onAnswerSelect(index)}
              className={`w-full text-left p-3 rounded-lg border transition-all duration-200 ${
                selectedAnswer === index
                  ? 'border-blue-500 bg-blue-50 text-blue-900'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          ))}
        </div>
        
        <button
          onClick={onNext}
          disabled={selectedAnswer === null}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {currentQuestion === totalQuestions ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </motion.div>
  );
};

const AITutorChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI tutor. How can I help you with your learning today?",
      isAI: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isAI: false,
      timestamp: new Date()
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        text: "That's a great question! Let me help you understand this concept better. Could you provide more specific details about what you'd like to learn?",
        isAI: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiResponse]);
      setLoading(false);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="card h-96 flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-900 flex items-center">
          <MessageCircle className="w-5 h-5 mr-2 text-blue-500" />
          AI Tutor Chat
        </h3>
      </div>
      
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isAI ? 'justify-start' : 'justify-end'}`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                message.isAI
                  ? 'bg-gray-100 text-gray-900'
                  : 'bg-blue-500 text-white'
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-4 py-2 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <div className="flex space-x-2">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask me anything..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button
          onClick={handleSendMessage}
          className="btn-primary px-4 py-2"
        >
          Send
        </button>
      </div>
    </motion.div>
  );
};

export default Learning;

