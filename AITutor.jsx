import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Send, 
  Bot, 
  User, 
  RotateCcw,
  Lightbulb,
  BookOpen,
  Calculator,
  Microscope,
  Globe,
  Zap
} from 'lucide-react';

const AITutor = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your AI tutor. I'm here to help you with any questions you have about your studies. What would you like to learn about today?",
      isAI: true,
      timestamp: new Date(),
      type: 'greeting'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickTopics = [
    { icon: Calculator, label: 'Mathematics', topic: 'Help me with math problems' },
    { icon: Microscope, label: 'Science', topic: 'Explain science concepts' },
    { icon: BookOpen, label: 'Literature', topic: 'Help with reading and writing' },
    { icon: Globe, label: 'History', topic: 'Tell me about historical events' },
    { icon: Lightbulb, label: 'General', topic: 'I have a general question' }
  ];

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || loading) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputMessage,
      isAI: false,
      timestamp: new Date(),
      type: 'user'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);
    setIsTyping(true);

    // Simulate AI response with different types based on content
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, aiResponse]);
      setLoading(false);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const generateAIResponse = (userInput) => {
    const input = userInput.toLowerCase();
    let response = "";
    let type = "general";

    if (input.includes('math') || input.includes('calculate') || input.includes('equation')) {
      response = "I'd be happy to help you with mathematics! Could you please share the specific problem or concept you're working on? I can help with algebra, geometry, calculus, and more. Feel free to type out the problem or describe what you're trying to solve.";
      type = "math";
    } else if (input.includes('science') || input.includes('physics') || input.includes('chemistry') || input.includes('biology')) {
      response = "Science is fascinating! I can help explain scientific concepts, theories, and phenomena. What specific area of science are you interested in? Whether it's physics, chemistry, biology, or earth science, I'm here to make complex concepts easier to understand.";
      type = "science";
    } else if (input.includes('history') || input.includes('historical') || input.includes('past')) {
      response = "History is full of amazing stories and important lessons! I can help you understand historical events, figures, and their significance. What time period or historical topic would you like to explore?";
      type = "history";
    } else if (input.includes('english') || input.includes('literature') || input.includes('writing') || input.includes('grammar')) {
      response = "I can help you with English language and literature! Whether you need help with grammar, writing techniques, analyzing literature, or improving your reading comprehension, I'm here to assist. What specific aspect would you like to work on?";
      type = "literature";
    } else if (input.includes('help') || input.includes('confused') || input.includes('don\'t understand')) {
      response = "I understand that learning can sometimes be challenging, but don't worry - I'm here to help! Could you tell me more specifically what you're struggling with? The more details you provide, the better I can assist you in understanding the concept.";
      type = "help";
    } else {
      const responses = [
        "That's an interesting question! Let me help you understand this better. Could you provide more specific details about what you'd like to know?",
        "I'm here to help you learn! Could you elaborate on your question so I can give you the most helpful response?",
        "Great question! To give you the best possible answer, could you share more context about what you're trying to understand?",
        "I'd love to help you with that! Could you provide a bit more detail about your question so I can assist you effectively?",
        "That's a thoughtful question! Let me help you explore this topic. Could you tell me more about what specifically you'd like to know?"
      ];
      response = responses[Math.floor(Math.random() * responses.length)];
      type = "general";
    }

    return {
      id: messages.length + 2,
      text: response,
      isAI: true,
      timestamp: new Date(),
      type: type
    };
  };

  const handleQuickTopic = (topic) => {
    setInputMessage(topic);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hello! I'm your AI tutor. I'm here to help you with any questions you have about your studies. What would you like to learn about today?",
        isAI: true,
        timestamp: new Date(),
        type: 'greeting'
      }
    ]);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'math': return <Calculator className="w-4 h-4" />;
      case 'science': return <Microscope className="w-4 h-4" />;
      case 'history': return <Globe className="w-4 h-4" />;
      case 'literature': return <BookOpen className="w-4 h-4" />;
      case 'help': return <Lightbulb className="w-4 h-4" />;
      default: return <Bot className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'math': return 'bg-blue-100 text-blue-600';
      case 'science': return 'bg-green-100 text-green-600';
      case 'history': return 'bg-purple-100 text-purple-600';
      case 'literature': return 'bg-yellow-100 text-yellow-600';
      case 'help': return 'bg-orange-100 text-orange-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                AI Tutor Chat
              </h1>
              <p className="text-gray-600 text-lg">
                Your personal AI learning assistant is ready to help
              </p>
            </div>
            <button
              onClick={clearChat}
              className="btn-secondary flex items-center"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              New Chat
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Quick Topics Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                Quick Topics
              </h3>
              <div className="space-y-2">
                {quickTopics.map((topic, index) => {
                  const Icon = topic.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleQuickTopic(topic.topic)}
                      className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center"
                    >
                      <Icon className="w-5 h-5 mr-3 text-gray-500" />
                      <span className="text-sm font-medium text-gray-700">
                        {topic.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Chat Interface */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="card h-[600px] flex flex-col">
              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 p-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${message.isAI ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`flex max-w-xs lg:max-w-md ${message.isAI ? 'flex-row' : 'flex-row-reverse'}`}>
                      {/* Avatar */}
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        message.isAI 
                          ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white mr-3' 
                          : 'bg-gray-200 text-gray-600 ml-3'
                      }`}>
                        {message.isAI ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                      </div>
                      
                      {/* Message Content */}
                      <div className={`flex-1 ${message.isAI ? 'text-left' : 'text-right'}`}>
                        <div className={`inline-block px-4 py-3 rounded-2xl ${
                          message.isAI 
                            ? 'bg-gray-100 text-gray-900' 
                            : 'bg-gradient-to-r from-blue-500 to-green-500 text-white'
                        }`}>
                          <p className="text-sm">{message.text}</p>
                        </div>
                        
                        {/* Message Type Badge for AI */}
                        {message.isAI && message.type !== 'greeting' && (
                          <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs mt-2 ${getTypeColor(message.type)}`}>
                            {getTypeIcon(message.type)}
                            <span className="ml-1 capitalize">{message.type}</span>
                          </div>
                        )}
                        
                        <div className={`text-xs text-gray-500 mt-1 ${message.isAI ? 'text-left' : 'text-right'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-center">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white mr-3">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 p-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything about your studies..."
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={loading}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={loading || !inputMessage.trim()}
                    className="btn-primary px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Press Enter to send or click the send button
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
