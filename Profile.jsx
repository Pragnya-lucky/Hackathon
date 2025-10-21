import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, 
  Mail, 
  Award, 
  Calendar, 
  Edit3, 
  Save, 
  X,
  Trophy,
  Target,
  BookOpen,
  Clock,
  Star,
  TrendingUp
} from 'lucide-react';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    username: '',
    email: '',
    bio: '',
    interests: [],
    goals: []
  });
  const [stats, setStats] = useState({
    totalLessons: 0,
    completedLessons: 0,
    totalQuizzes: 0,
    completedQuizzes: 0,
    averageScore: 0,
    educoins: 0,
    streak: 0,
    joinDate: new Date()
  });
  const [achievements, setAchievements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading profile data
    setTimeout(() => {
      setProfileData({
        username: user?.username || '',
        email: user?.email || '',
        bio: 'Passionate learner exploring the world of knowledge through AI-powered education.',
        interests: ['Mathematics', 'Science', 'Technology', 'Literature'],
        goals: ['Complete 50 lessons', 'Achieve 90% average score', 'Maintain 30-day streak']
      });

      setStats({
        totalLessons: 24,
        completedLessons: 18,
        totalQuizzes: 45,
        completedQuizzes: 32,
        averageScore: 87,
        educoins: user?.educoins || 0,
        streak: 7,
        joinDate: new Date('2024-01-15')
      });

      setAchievements([
        { id: 1, title: 'First Steps', description: 'Completed your first lesson', icon: '🎯', earned: true, date: '2024-01-16' },
        { id: 2, title: 'Quiz Master', description: 'Scored 100% on 5 quizzes', icon: '🏆', earned: true, date: '2024-01-20' },
        { id: 3, title: 'Streak Keeper', description: 'Maintained 7-day learning streak', icon: '🔥', earned: true, date: '2024-01-22' },
        { id: 4, title: 'Knowledge Seeker', description: 'Completed 10 lessons', icon: '📚', earned: true, date: '2024-01-25' },
        { id: 5, title: 'Perfect Score', description: 'Achieve 100% on any quiz', icon: '⭐', earned: false, date: null },
        { id: 6, title: 'Month Warrior', description: 'Maintain 30-day streak', icon: '💪', earned: false, date: null }
      ]);

      setLoading(false);
    }, 1000);
  }, [user]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    // Here you would typically save to backend
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addInterest = (interest) => {
    if (interest.trim() && !profileData.interests.includes(interest.trim())) {
      setProfileData(prev => ({
        ...prev,
        interests: [...prev.interests, interest.trim()]
      }));
    }
  };

  const removeInterest = (index) => {
    setProfileData(prev => ({
      ...prev,
      interests: prev.interests.filter((_, i) => i !== index)
    }));
  };

  const addGoal = (goal) => {
    if (goal.trim() && !profileData.goals.includes(goal.trim())) {
      setProfileData(prev => ({
        ...prev,
        goals: [...prev.goals, goal.trim()]
      }));
    }
  };

  const removeGoal = (index) => {
    setProfileData(prev => ({
      ...prev,
      goals: prev.goals.filter((_, i) => i !== index)
    }));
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
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
            My Profile
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your profile, track progress, and view achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                  <User className="w-5 h-5 mr-2 text-blue-500" />
                  Profile Information
                </h2>
                {!isEditing ? (
                  <button
                    onClick={handleEdit}
                    className="btn-secondary flex items-center"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSave}
                      className="btn-primary flex items-center"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="btn-secondary flex items-center"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Username
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        value={profileData.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    ) : (
                      <div className="flex items-center text-gray-900">
                        <User className="w-4 h-4 mr-2 text-gray-400" />
                        {profileData.username}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="flex items-center text-gray-900">
                      <Mail className="w-4 h-4 mr-2 text-gray-400" />
                      {profileData.email}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => handleInputChange('bio', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  ) : (
                    <p className="text-gray-700">{profileData.bio}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interests
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.interests.map((interest, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                      >
                        {interest}
                        {isEditing && (
                          <button
                            onClick={() => removeInterest(index)}
                            className="ml-2 text-blue-600 hover:text-blue-800"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                    {isEditing && (
                      <input
                        type="text"
                        placeholder="Add interest..."
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addInterest(e.target.value);
                            e.target.value = '';
                          }
                        }}
                        className="px-3 py-1 border border-gray-300 rounded-full text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Learning Goals
                  </label>
                  <div className="space-y-2">
                    {profileData.goals.map((goal, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="flex items-center">
                          <Target className="w-4 h-4 mr-2 text-green-500" />
                          <span className="text-gray-700">{goal}</span>
                        </div>
                        {isEditing && (
                          <button
                            onClick={() => removeGoal(index)}
                            className="text-red-500 hover:text-red-700"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                    {isEditing && (
                      <input
                        type="text"
                        placeholder="Add learning goal..."
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            addGoal(e.target.value);
                            e.target.value = '';
                          }
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    )}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="card"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                Achievements
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                      achievement.earned
                        ? 'border-yellow-200 bg-yellow-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-2xl">{achievement.icon}</div>
                      {achievement.earned && (
                        <div className="text-xs text-yellow-600 font-medium">
                          {achievement.date}
                        </div>
                      )}
                    </div>
                    <h3 className={`font-semibold mb-1 ${
                      achievement.earned ? 'text-yellow-800' : 'text-gray-500'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-sm ${
                      achievement.earned ? 'text-yellow-700' : 'text-gray-400'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Stats Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Learning Stats */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-green-500" />
                Learning Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Lessons Completed</span>
                  <span className="font-semibold">{stats.completedLessons}/{stats.totalLessons}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                    style={{ width: `${(stats.completedLessons / stats.totalLessons) * 100}%` }}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Average Score</span>
                  <span className="font-semibold text-green-600">{stats.averageScore}%</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">EduCoins</span>
                  <span className="font-semibold text-yellow-600 flex items-center">
                    <Award className="w-4 h-4 mr-1" />
                    {stats.educoins}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Current Streak</span>
                  <span className="font-semibold text-orange-600 flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {stats.streak} days
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2 text-purple-500" />
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full btn-primary text-sm">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Continue Learning
                </button>
                <button className="w-full btn-secondary text-sm">
                  <Target className="w-4 h-4 mr-2" />
                  Set New Goals
                </button>
                <button className="w-full btn-secondary text-sm">
                  <Trophy className="w-4 h-4 mr-2" />
                  View All Achievements
                </button>
              </div>
            </motion.div>

            {/* Account Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-blue-500" />
                Account Info
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Member since</span>
                  <span>{stats.joinDate.toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Account type</span>
                  <span className="capitalize">{user?.role}</span>
                </div>
                <div className="flex justify-between">
                  <span>Status</span>
                  <span className="text-green-600 font-medium">Active</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

