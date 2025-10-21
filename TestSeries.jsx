import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Clock, 
  Target, 
  Award, 
  Star,
  Play,
  RotateCcw,
  CheckCircle,
  XCircle,
  Trophy,
  Zap
} from 'lucide-react';

const TestSeries = () => {
  const [games, setGames] = useState([]);
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameScore, setGameScore] = useState(0);
  const [gameTime, setGameTime] = useState(0);
  const [gameActive, setGameActive] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading games
    setTimeout(() => {
      setGames([
        {
          id: 1,
          title: 'Math Speed Challenge',
          description: 'Solve math problems as fast as you can!',
          difficulty: 'Easy',
          duration: '2 min',
          category: 'Mathematics',
          icon: '🧮',
          highScore: 0,
          type: 'math'
        },
        {
          id: 2,
          title: 'Word Builder',
          description: 'Create words from given letters to score points.',
          difficulty: 'Medium',
          duration: '3 min',
          category: 'Language',
          icon: '📝',
          highScore: 0,
          type: 'word'
        },
        {
          id: 3,
          title: 'Memory Master',
          description: 'Test your memory with sequence patterns.',
          difficulty: 'Hard',
          duration: '5 min',
          category: 'Memory',
          icon: '🧠',
          highScore: 0,
          type: 'memory'
        },
        {
          id: 4,
          title: 'Science Quiz Race',
          description: 'Answer science questions in a race against time.',
          difficulty: 'Medium',
          duration: '4 min',
          category: 'Science',
          icon: '🔬',
          highScore: 0,
          type: 'quiz'
        },
        {
          id: 5,
          title: 'Pattern Recognition',
          description: 'Identify patterns and complete sequences.',
          difficulty: 'Hard',
          duration: '6 min',
          category: 'Logic',
          icon: '🔍',
          highScore: 0,
          type: 'pattern'
        },
        {
          id: 6,
          title: 'Speed Typing',
          description: 'Type as fast and accurately as possible.',
          difficulty: 'Easy',
          duration: '2 min',
          category: 'Language',
          icon: '⌨️',
          highScore: 0,
          type: 'typing'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleGameSelect = (game) => {
    setSelectedGame(game);
    setGameScore(0);
    setGameTime(0);
    setGameActive(false);
  };

  const startGame = () => {
    setGameActive(true);
    setGameTime(0);
    setGameScore(0);
  };

  const endGame = () => {
    setGameActive(false);
    if (gameScore > selectedGame.highScore) {
      setGames(prev => prev.map(game => 
        game.id === selectedGame.id 
          ? { ...game, highScore: gameScore }
          : game
      ));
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
            Test Series & Mini-Games
          </h1>
          <p className="text-gray-600 text-lg">
            Challenge yourself with fun educational games and improve your skills
          </p>
        </motion.div>

        {!selectedGame ? (
          /* Games Grid */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {games.map((game, index) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="card group cursor-pointer hover:shadow-xl transition-all duration-300"
                onClick={() => handleGameSelect(game)}
              >
                <div className="text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {game.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {game.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {game.description}
                  </p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Difficulty</span>
                      <span className={`px-2 py-1 rounded-full ${getDifficultyColor(game.difficulty)}`}>
                        {game.difficulty}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Duration</span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {game.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Category</span>
                      <span className="text-gray-900 font-medium">{game.category}</span>
                    </div>
                    {game.highScore > 0 && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">High Score</span>
                        <span className="flex items-center text-yellow-600">
                          <Trophy className="w-4 h-4 mr-1" />
                          {game.highScore}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <button className="w-full btn-primary flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                    <Play className="w-5 h-5 mr-2" />
                    Play Game
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* Game Interface */
          <GameInterface
            game={selectedGame}
            score={gameScore}
            time={gameTime}
            active={gameActive}
            onStart={startGame}
            onEnd={endGame}
            onBack={() => setSelectedGame(null)}
            onScoreChange={setGameScore}
            onTimeChange={setGameTime}
          />
        )}
      </div>
    </div>
  );
};

const GameInterface = ({ game, score, time, active, onStart, onEnd, onBack, onScoreChange, onTimeChange }) => {
  const [gameState, setGameState] = useState('ready'); // ready, playing, finished
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState('');
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    let interval;
    if (active && gameState === 'playing') {
      interval = setInterval(() => {
        onTimeChange(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [active, gameState, onTimeChange]);

  const generateQuestion = () => {
    switch (game.type) {
      case 'math':
        const a = Math.floor(Math.random() * 20) + 1;
        const b = Math.floor(Math.random() * 20) + 1;
        const operation = ['+', '-', '*'][Math.floor(Math.random() * 3)];
        let answer;
        let question;
        
        switch (operation) {
          case '+':
            answer = a + b;
            question = `${a} + ${b} = ?`;
            break;
          case '-':
            answer = Math.max(a, b) - Math.min(a, b);
            question = `${Math.max(a, b)} - ${Math.min(a, b)} = ?`;
            break;
          case '*':
            answer = a * b;
            question = `${a} × ${b} = ?`;
            break;
        }
        
        return { question, answer: answer.toString() };
      
      case 'word':
        const words = ['CAT', 'DOG', 'SUN', 'MOON', 'STAR', 'TREE', 'BIRD', 'FISH'];
        const word = words[Math.floor(Math.random() * words.length)];
        const scrambled = word.split('').sort(() => Math.random() - 0.5).join('');
        return { question: `Unscramble: ${scrambled}`, answer: word };
      
      case 'memory':
        const sequence = Array.from({ length: 3 + Math.floor(score / 5) }, () => 
          Math.floor(Math.random() * 4) + 1
        );
        return { question: `Remember this sequence: ${sequence.join(' - ')}`, answer: sequence.join('') };
      
      case 'quiz':
        const questions = [
          { q: 'What is the chemical symbol for water?', a: 'H2O' },
          { q: 'What planet is known as the Red Planet?', a: 'Mars' },
          { q: 'What is the largest mammal?', a: 'Blue whale' },
          { q: 'What gas do plants absorb from the atmosphere?', a: 'CO2' }
        ];
        const q = questions[Math.floor(Math.random() * questions.length)];
        return { question: q.q, answer: q.a };
      
      default:
        return { question: 'Sample question', answer: 'sample' };
    }
  };

  const startGame = () => {
    setGameState('playing');
    onStart();
    setCurrentQuestion(generateQuestion());
    setUserAnswer('');
    setFeedback('');
    setStreak(0);
  };

  const checkAnswer = () => {
    if (userAnswer.toLowerCase().trim() === currentQuestion.answer.toLowerCase().trim()) {
      setFeedback('Correct! 🎉');
      onScoreChange(score + 10 + (streak * 2));
      setStreak(prev => prev + 1);
      setTimeout(() => {
        setCurrentQuestion(generateQuestion());
        setUserAnswer('');
        setFeedback('');
      }, 1000);
    } else {
      setFeedback(`Wrong! The answer was ${currentQuestion.answer}`);
      setStreak(0);
      setTimeout(() => {
        setCurrentQuestion(generateQuestion());
        setUserAnswer('');
        setFeedback('');
      }, 2000);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="max-w-4xl mx-auto"
    >
      {/* Game Header */}
      <div className="card mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="text-4xl mr-4">{game.icon}</div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{game.title}</h2>
              <p className="text-gray-600">{game.description}</p>
            </div>
          </div>
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {gameState === 'playing' && (
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">{score}</div>
              <div className="text-sm text-blue-600">Score</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">{formatTime(time)}</div>
              <div className="text-sm text-green-600">Time</div>
            </div>
            <div className="bg-yellow-50 rounded-lg p-4">
              <div className="text-2xl font-bold text-yellow-600">{streak}</div>
              <div className="text-sm text-yellow-600">Streak</div>
            </div>
          </div>
        )}
      </div>

      {/* Game Content */}
      <div className="card">
        {gameState === 'ready' && (
          <div className="text-center py-12">
            <div className="text-6xl mb-6">{game.icon}</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Play?</h3>
            <p className="text-gray-600 mb-8">
              {game.description}<br />
              Duration: {game.duration} • Difficulty: {game.difficulty}
            </p>
            <button
              onClick={startGame}
              className="btn-primary text-lg px-8 py-4 flex items-center mx-auto"
            >
              <Play className="w-6 h-6 mr-2" />
              Start Game
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className="py-8">
            <div className="text-center mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {currentQuestion?.question}
              </h3>
              
              <div className="max-w-md mx-auto">
                <input
                  type="text"
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && checkAnswer()}
                  placeholder="Your answer..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center text-lg"
                  autoFocus
                />
                
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 p-3 rounded-lg ${
                      feedback.includes('Correct') 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {feedback}
                  </motion.div>
                )}
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={checkAnswer}
                className="btn-primary mr-4"
              >
                Submit Answer
              </button>
              <button
                onClick={() => {
                  setGameState('finished');
                  onEnd();
                }}
                className="btn-secondary"
              >
                End Game
              </button>
            </div>
          </div>
        )}

        {gameState === 'finished' && (
          <div className="text-center py-12">
            <div className="text-6xl mb-6">🏆</div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Game Over!</h3>
            <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-8">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-blue-600">{score}</div>
                <div className="text-sm text-blue-600">Final Score</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <div className="text-2xl font-bold text-green-600">{formatTime(time)}</div>
                <div className="text-sm text-green-600">Time Taken</div>
              </div>
            </div>
            
            {score > game.highScore && (
              <div className="bg-yellow-100 border border-yellow-300 text-yellow-800 px-4 py-3 rounded-lg mb-6">
                🎉 New High Score! 🎉
              </div>
            )}
            
            <div className="space-x-4">
              <button
                onClick={startGame}
                className="btn-primary"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Play Again
              </button>
              <button
                onClick={onBack}
                className="btn-secondary"
              >
                Back to Games
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default TestSeries;

