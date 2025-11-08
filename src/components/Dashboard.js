import React from 'react';
import { Plus, Download, TrendingUp, Users, Clock, CheckCircle2 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const Dashboard = () => {
  // Sample data for charts
  const analyticsData = [
    { name: 'S', value: 12 },
    { name: 'M', value: 19 },
    { name: 'T', value: 15 },
    { name: 'W', value: 25 },
    { name: 'T', value: 22 },
    { name: 'F', value: 30 },
    { name: 'S', value: 28 },
  ];

  const pieData = [
    { name: 'Completed', value: 45, color: '#10b981' },
    { name: 'In Progress', value: 30, color: '#3b82f6' },
    { name: 'Pending', value: 25, color: '#f59e0b' },
  ];

  const projects = [
    { title: 'Develop API endpoints', desc: 'Backend development for user management' },
    { title: 'Design UI Components', desc: 'Create reusable component library' },
    { title: 'Database Optimization', desc: 'Improve query performance' },
    { title: 'Mobile App Development', desc: 'iOS and Android app creation' },
    { title: 'Security Audit', desc: 'Review and fix security vulnerabilities' },
  ];

  const teamMembers = [
    { name: 'Sarah Johnson', role: 'Frontend Developer', avatar: 'SJ' },
    { name: 'Mike Chen', role: 'Backend Developer', avatar: 'MC' },
    { name: 'Emily Davis', role: 'UI/UX Designer', avatar: 'ED' },
    { name: 'David Park', role: 'Project Manager', avatar: 'DP' },
  ];

  return (
    <div className="ml-64 pt-20 p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening with your projects today.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
              <Plus className="w-4 h-4" />
              Add Project
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              Import Data
            </button>
          </div>
        </div>
      </div>

      {/* First Row - 4 Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Projects</h3>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">24</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <CheckCircle2 className="w-4 h-4 text-green-500" />
            <span>Completed last month</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Active Tasks</h3>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">18</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <TrendingUp className="w-4 h-4 text-green-500" />
            <span>Increased by 12%</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Team Members</h3>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">12</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Users className="w-4 h-4 text-purple-500" />
            <span>All active</span>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Hours Tracked</h3>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-gray-900 mb-2">142</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4 text-orange-500" />
            <span>This week</span>
          </div>
        </div>
      </div>

      {/* Second Row - 3 Cards */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Project Analytics Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 col-span-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Project Analytics</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} />
              <YAxis stroke="#9ca3af" fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Reminders Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Reminders</h3>
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-900 mb-1">Meeting with Arc company</p>
            <p className="text-xs text-gray-500">2:30 PM - Today</p>
          </div>
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
            <Clock className="w-4 h-4" />
            Start Meeting
          </button>
        </div>

        {/* Projects Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Project</h3>
            <button className="flex items-center gap-1 px-3 py-1 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
              New
            </button>
          </div>
          <div className="space-y-4">
            {projects.map((project, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle2 className="w-4 h-4 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900 mb-1">{project.title}</h4>
                  <p className="text-xs text-gray-500">{project.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-3 gap-6">
        {/* Time Tracker Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Time Tracker</h3>
          <div className="text-center mb-6">
            <p className="text-4xl font-bold text-gray-900 mb-2">02:45:30</p>
            <p className="text-sm text-gray-500">Today's total time</p>
          </div>
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              Play
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
              <div className="w-4 h-4 border-2 border-gray-700 rounded"></div>
              Pause
            </button>
          </div>
        </div>

        {/* Team Collaboration Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Team Collaboration</h3>
            <button className="flex items-center gap-1 px-3 py-1 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
              <Plus className="w-4 h-4" />
              Add Member
            </button>
          </div>
          <div className="space-y-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white font-medium text-sm">
                  {member.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{member.name}</p>
                  <p className="text-xs text-gray-500">{member.role}</p>
                </div>
                <button className="px-3 py-1 text-xs text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  View
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Project Progress Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Progress</h3>
          <div className="mb-6">
            <ResponsiveContainer width="100%" height={150}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-700">Completed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
              <span className="text-sm text-gray-700">In Progress</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-500"></div>
              <span className="text-sm text-gray-700">Pending</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

