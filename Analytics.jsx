import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  TrendingUp, 
  Award, 
  Clock,
  BookOpen,
  Target,
  Download,
  Filter,
  Calendar,
  Eye,
  Star
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const Analytics = () => {
  const [students, setStudents] = useState([]);
  const [progressData, setProgressData] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);
  const [subjectData, setSubjectData] = useState([]);
  const [timeRange, setTimeRange] = useState('30');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading analytics data
    setTimeout(() => {
      setStudents([
        {
          id: 1,
          name: 'Alice Johnson',
          email: 'alice@example.com',
          educoins: 1250,
          completedLessons: 18,
          totalLessons: 24,
          averageScore: 92,
          lastActive: '2 hours ago',
          streak: 12,
          performance: 'excellent'
        },
        {
          id: 2,
          name: 'Bob Smith',
          email: 'bob@example.com',
          educoins: 890,
          completedLessons: 15,
          totalLessons: 24,
          averageScore: 78,
          lastActive: '1 day ago',
          streak: 5,
          performance: 'good'
        },
        {
          id: 3,
          name: 'Carol Davis',
          email: 'carol@example.com',
          educoins: 2100,
          completedLessons: 22,
          totalLessons: 24,
          averageScore: 95,
          lastActive: '30 minutes ago',
          streak: 20,
          performance: 'excellent'
        },
        {
          id: 4,
          name: 'David Wilson',
          email: 'david@example.com',
          educoins: 650,
          completedLessons: 8,
          totalLessons: 24,
          averageScore: 65,
          lastActive: '3 days ago',
          streak: 1,
          performance: 'needs_improvement'
        },
        {
          id: 5,
          name: 'Eva Brown',
          email: 'eva@example.com',
          educoins: 1100,
          completedLessons: 16,
          totalLessons: 24,
          averageScore: 85,
          lastActive: '4 hours ago',
          streak: 8,
          performance: 'good'
        }
      ]);

      setProgressData([
        { date: '2024-01-01', completions: 12, newUsers: 3 },
        { date: '2024-01-02', completions: 18, newUsers: 5 },
        { date: '2024-01-03', completions: 15, newUsers: 2 },
        { date: '2024-01-04', completions: 22, newUsers: 4 },
        { date: '2024-01-05', completions: 19, newUsers: 3 },
        { date: '2024-01-06', completions: 25, newUsers: 6 },
        { date: '2024-01-07', completions: 28, newUsers: 7 }
      ]);

      setPerformanceData([
        { subject: 'Mathematics', averageScore: 87, totalStudents: 45, completed: 38 },
        { subject: 'Science', averageScore: 82, totalStudents: 42, completed: 35 },
        { subject: 'Language', averageScore: 91, totalStudents: 38, completed: 36 },
        { subject: 'History', averageScore: 76, totalStudents: 35, completed: 28 }
      ]);

      setSubjectData([
        { name: 'Completed', value: 137, color: '#10b981' },
        { name: 'In Progress', value: 23, color: '#f59e0b' },
        { name: 'Not Started', value: 8, color: '#ef4444' }
      ]);

      setLoading(false);
    }, 1000);
  }, []);

  const getPerformanceColor = (performance) => {
    switch (performance) {
      case 'excellent': return 'text-green-600 bg-green-100';
      case 'good': return 'text-blue-600 bg-blue-100';
      case 'needs_improvement': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPerformanceLabel = (performance) => {
    switch (performance) {
      case 'excellent': return 'Excellent';
      case 'good': return 'Good';
      case 'needs_improvement': return 'Needs Improvement';
      default: return 'Unknown';
    }
  };

  const totalStudents = students.length;
  const averageScore = students.reduce((sum, student) => sum + student.averageScore, 0) / totalStudents;
  const totalEduCoins = students.reduce((sum, student) => sum + student.educoins, 0);
  const activeStudents = students.filter(student => student.lastActive.includes('hour') || student.lastActive.includes('minute')).length;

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
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                Analytics Dashboard
              </h1>
              <p className="text-gray-600 text-lg">
                Monitor student progress and learning analytics
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
              </select>
              <button className="btn-primary flex items-center">
                <Download className="w-4 h-4 mr-2" />
                Export Data
              </button>
            </div>
          </div>
        </motion.div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              title: 'Total Students',
              value: totalStudents,
              icon: Users,
              color: 'from-blue-500 to-blue-600',
              change: '+12%'
            },
            {
              title: 'Average Score',
              value: `${Math.round(averageScore)}%`,
              icon: TrendingUp,
              color: 'from-green-500 to-green-600',
              change: '+5%'
            },
            {
              title: 'Total EduCoins',
              value: totalEduCoins.toLocaleString(),
              icon: Award,
              color: 'from-yellow-500 to-yellow-600',
              change: '+18%'
            },
            {
              title: 'Active Students',
              value: activeStudents,
              icon: Clock,
              color: 'from-purple-500 to-purple-600',
              change: '+8%'
            }
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card group hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600 flex items-center">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Progress Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="card"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-blue-500" />
              Learning Progress
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="completions" 
                    stroke="#3b82f6" 
                    fill="#3b82f6"
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Subject Performance */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="card"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-green-500" />
              Subject Performance
            </h3>
            <div className="space-y-4">
              {performanceData.map((subject, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{subject.subject}</h4>
                    <span className="text-sm text-gray-600">{subject.averageScore}% avg</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{subject.completed}/{subject.totalStudents} students completed</span>
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                        style={{ width: `${(subject.completed / subject.totalStudents) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Students Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center">
              <Users className="w-5 h-5 mr-2 text-purple-500" />
              Student Performance
            </h3>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select className="px-3 py-1 border border-gray-300 rounded-lg text-sm">
                <option>All Students</option>
                <option>High Performers</option>
                <option>Needs Attention</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Student</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Progress</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Score</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">EduCoins</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Streak</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student, index) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200"
                  >
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-medium text-gray-900">{student.name}</div>
                        <div className="text-sm text-gray-500">{student.email}</div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div
                            className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                            style={{ width: `${(student.completedLessons / student.totalLessons) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm text-gray-600">
                          {student.completedLessons}/{student.totalLessons}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <Star className="w-4 h-4 text-yellow-500 mr-1" />
                        <span className="font-medium">{student.averageScore}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <Award className="w-4 h-4 text-yellow-500 mr-1" />
                        <span className="font-medium">{student.educoins}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-orange-500 mr-1" />
                        <span className="font-medium">{student.streak} days</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPerformanceColor(student.performance)}`}>
                        {getPerformanceLabel(student.performance)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        onClick={() => setSelectedStudent(student)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center"
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Completion Status Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Target className="w-5 h-5 mr-2 text-indigo-500" />
                Completion Status
              </h3>
              <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={subjectData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {subjectData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                {subjectData.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm text-gray-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-pink-500" />
                Recent Activity
              </h3>
              <div className="space-y-4">
                {[
                  { action: 'Alice completed Mathematics Quiz', time: '2 hours ago', type: 'completion' },
                  { action: 'Bob started Science Lesson 5', time: '4 hours ago', type: 'start' },
                  { action: 'Carol earned 100 EduCoins', time: '6 hours ago', type: 'reward' },
                  { action: 'David improved his streak to 3 days', time: '1 day ago', type: 'streak' },
                  { action: 'Eva achieved 90% on Language Test', time: '2 days ago', type: 'achievement' }
                ].map((activity, index) => (
                  <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                    <div className={`w-2 h-2 rounded-full mr-3 ${
                      activity.type === 'completion' ? 'bg-green-500' :
                      activity.type === 'start' ? 'bg-blue-500' :
                      activity.type === 'reward' ? 'bg-yellow-500' :
                      activity.type === 'streak' ? 'bg-orange-500' :
                      'bg-purple-500'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Analytics;

