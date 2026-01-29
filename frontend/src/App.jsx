
import { useState, useEffect, useRef } from 'react';
import { 
  Building2, Users, ClipboardList, Package, DollarSign, 
  Calendar, LogOut, Menu, X, Plus, Edit, Trash2, Check, 
  XCircle, Camera, Upload, MapPin, Eye, ChevronDown,
  CheckCircle, Clock, AlertCircle, TrendingUp, Home
} from 'lucide-react';

import { authAPI, projectAPI, taskAPI, materialAPI, attendanceAPI, paymentAPI, dashboardAPI } from './utils/api';
import { getCurrentLocation, calculateDistance, formatDistance } from './utils/gps';

import Login from './components/Login';
import Notifications from './components/Notifications';
import ManagerDashboard from './components/ManagerDashboard';

import logo from "./assets/logo.png";
import loginBg from "./assets/login-bg.mp4";

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await authAPI.checkSession();
      if (response.data.authenticated) {
        setUser(response.data.user);
        setCurrentView(response.data.user.role === 'manager' ? 'manager-dashboard' : 'foreman-dashboard');
      } else {
        setCurrentView('landing');
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setCurrentView('landing');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (user) => {
    setUser(user);
    setCurrentView(user.role === 'manager' ? 'manager-dashboard' : 'foreman-dashboard');
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      setUser(null);
      setCurrentView('landing');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'landing' && <LandingPage onNavigate={setCurrentView} />}
      {currentView === 'login' && <Login onLogin={handleLogin} />}
      
      {user && (
        <MainLayout 
          user={user} 
          currentView={currentView} 
          onNavigate={setCurrentView}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

function LandingPage({ onNavigate }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Create 30 animated particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 7 + 8,
      duration: Math.random() * 8 + 5,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-[#1e2a39] to-[#2c3e50] relative overflow-hidden">
      {/* Animated Background Particles - INFINITE ANIMATION */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="particle absolute bg-white rounded-full opacity-40 animate-pulse"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animation: `particle-float ${particle.duration}s infinite ease-in-out ${particle.delay}s, pulse 2s infinite`
            }}
          />
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10">
        {/* HEADER with Logo */}
        <nav className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 rounded-xl">
                  <img src={logo}  alt="Company Logo" className="w-16 h-16 object-cover rounded-xl"/>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">The 8 Construction ERP</h1>
                <p className="text-white/80 text-sm">Your Trusted Building Partner</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('login')}
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition transform hover:scale-105 shadow-2xl"
            >
              Log In →
            </button>
          </div>
        </nav>

        {/* HERO SECTION */}
        <div className="container mx-auto px-6 py-20">
          <div className="text-center max-w-5xl mx-auto">
            {/* Animated Title */}
            <div className="mb-8 animate-slide-up">
              <h2 className="text-7xl font-black text-white mb-6 leading-tight">
                Build Smarter.<br />
                <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
                  Manage Better.
                </span>
              </h2>
              <p className="text-2xl text-white/90 mb-8 font-light">
                The Complete Construction Management System for project managers and foremen
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <button
                onClick={() => onNavigate('login')}
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-5 rounded-full text-xl font-bold hover:from-purple-700 hover:to-blue-700 transition transform hover:scale-110 shadow-2xl flex items-center space-x-2"
              >
                <span>Get Started </span>
                <span className="text-2xl">→</span>
              </button>
              <button
                className="bg-white/10 backdrop-blur-md text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-white/20 transition border-2 border-white/30"
              >
                Watch Demo
              </button>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {[
                { icon: Building2, label: 'Active Projects', value: '50+' },
                { icon: Users, label: 'Team Members', value: '50+' },
                { icon: CheckCircle, label: 'Tasks Completed', value: '100+' },
                { icon: TrendingUp, label: 'Success Rate', value: '98%' }
              ].map((stat, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition transform hover:scale-105">
                  <stat.icon className="text-yellow-300 mx-auto mb-3" size={32} />
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* FEATURES SECTION with Glassmorphism */}
          <div className="max-w-6xl mx-auto">
            <h3 className="text-4xl font-bold text-white text-center mb-12">
              Everything You Need to Manage Construction Projects
            </h3>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  icon: Building2, 
                  title: 'Smart Project Management', 
                  desc: 'Track multiple projects with real-time progress, budget monitoring, and deadline alerts. Never miss a deadline again.',
                  color: 'from-blue-500 to-cyan-500'
                },
                { 
                  icon: MapPin, 
                  title: 'GPS Attendance Tracking', 
                  desc: 'Verify foremen are on-site with automatic GPS validation. Eliminate attendance fraud instantly.',
                  color: 'from-green-500 to-emerald-500'
                },
                { 
                  icon: Camera, 
                  title: 'Photo Proof System', 
                  desc: 'Foremen upload task completion photos. Managers verify work remotely. Complete transparency.',
                  color: 'from-purple-500 to-pink-500'
                },
                { 
                  icon: Package, 
                  title: 'Material Management', 
                  desc: 'Request, approve, and track materials in seconds. Streamline your supply chain.',
                  color: 'from-orange-500 to-red-500'
                },
                { 
                  icon: DollarSign, 
                  title: 'Payment Automation', 
                  desc: 'Submit and approve payments with one click. Keep everyone paid on time.',
                  color: 'from-yellow-500 to-orange-500'
                },
                { 
                  icon: ClipboardList, 
                  title: 'Task Automation', 
                  desc: "Create, assign, and track tasks effortlessly. Know exactly what's happening.",
                  color: 'from-indigo-500 to-purple-500'
                }
              ].map((feature, i) => (
                <div
                  key={i}
                  className="group bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:bg-white/20 transition duration-500 transform hover:scale-105 hover:-translate-y-2 animate-slide-up"
                  style={{ animationDelay: `${0.6 + i * 0.1}s` }}
                >
                  <div className={`bg-gradient-to-r ${feature.color} p-4 rounded-2xl w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition`}>
                    <feature.icon className="text-white" size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-3">{feature.title}</h4>
                  <p className="text-white/80 text-lg leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* TESTIMONIAL / SOCIAL PROOF */}
          <div className="max-w-4xl mx-auto mt-20 bg-white/10 backdrop-blur-xl p-12 rounded-3xl border border-white/20 text-center animate-slide-up" style={{ animationDelay: '1.2s' }}>
            <div className="flex justify-center mb-6">
              {[1,2,3,4,5].map((star) => (
                <span key={star} className="text-yellow-400 text-4xl">★</span>
              ))}
            </div>
            <p className="text-2xl text-white font-light italic mb-6">
              "This ERP system transformed how we manage construction projects. We've increased efficiency by 40% and reduced delays by 60%. Absolutely game-changing!"
            </p>
            <div className="text-white/80">
              <p className="font-bold text-lg">— Construction Manager, Highway Project</p>
            </div>
          </div>

          {/* FINAL CTA */}
          <div className="text-center mt-20 animate-slide-up" style={{ animationDelay: '1.4s' }}>
            <h3 className="text-5xl font-bold text-white mb-6">
              Ready to Transform Your Construction Business?
            </h3>
            <p className="text-xl text-white/80 mb-8">
              Join hundreds of construction companies already using our platform
            </p>
            <button
              onClick={() => onNavigate('login')}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-gray-900 px-16 py-6 rounded-full text-2xl font-black hover:from-yellow-500 hover:to-orange-600 transition transform hover:scale-110 shadow-2xl"
            >
              Start Free Trial Today →
            </button>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="border-t border-white/20 mt-20 py-12">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <img src={logo}  alt="Company Logo" className="w-16 h-16 object-cover rounded-xl" size={32} />
                  <span className="text-xl font-bold text-white">Construction ERP</span>
                </div>
                <p className="text-white/70">Building the future of construction management.</p>
              </div>
              <div>
                <h5 className="text-white font-bold mb-4">Product</h5>
                <ul className="space-y-2 text-white/70">
                  <li className="hover:text-white cursor-pointer">Features</li>
                  <li className="hover:text-white cursor-pointer">Pricing</li>
                  <li className="hover:text-white cursor-pointer">Demo</li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-bold mb-4">Company</h5>
                <ul className="space-y-2 text-white/70">
                  <li className="hover:text-white cursor-pointer">About</li>
                  <li className="hover:text-white cursor-pointer">Contact</li>
                  <li className="hover:text-white cursor-pointer">Support</li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-bold mb-4">Legal</h5>
                <ul className="space-y-2 text-white/70">
                  <li className="hover:text-white cursor-pointer">Privacy</li>
                  <li className="hover:text-white cursor-pointer">Terms</li>
                  <li className="hover:text-white cursor-pointer">Security</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
              <p>© 2025 Construction ERP. All rights reserved. Built by Colman Serafin and Satyam Prince for the 8 construction industry.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function LoginPage({ onNavigate, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await authAPI.login({ username, password });
      onLogin(response.data.user);
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={loginBg} type="video/mp4" />
      </video>
      
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
        <div className="bg-white/40 backdrop-blur-md rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <img 
              src="https://the8constructioncompany.co.tz/wp-content/uploads/2022/12/logo-2-2.svg" 
              alt="Logo" 
              className="h-20 mx-auto mb-4"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <h2 className="text-3xl font-bold text-gray-800">Welcome Back</h2>
            <p className="text-gray-600 mt-2">Log in to your account</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 outline-none"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 outline-none"
                placeholder="Enter password"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>

          <button
            onClick={() => onNavigate('landing')}
            className="w-full mt-4 text-gray-600 hover:text-gray-800 transition"
          >
            ← Back to Home
          </button>

        </div>
      </div>
    </div>
  );
}

function MainLayout({ user, currentView, onNavigate, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const managerMenuItems = [
    { id: 'manager-dashboard', icon: Home, label: 'Dashboard' },
    { id: 'manager-projects', icon: Building2, label: 'Projects' },
    { id: 'manager-tasks', icon: ClipboardList, label: 'Tasks' },
    { id: 'manager-materials', icon: Package, label: 'Materials' },
    { id: 'manager-payments', icon: DollarSign, label: 'Payments' },
    { id: 'manager-attendance', icon: Calendar, label: 'Attendance' },
  ];

  const foremanMenuItems = [
    { id: 'foreman-dashboard', icon: Home, label: 'Dashboard' },
    { id: 'foreman-projects', icon: Building2, label: 'My Projects' },
    { id: 'foreman-tasks', icon: ClipboardList, label: 'Tasks' },
    { id: 'foreman-materials', icon: Package, label: 'Materials' },
    { id: 'foreman-attendance', icon: Calendar, label: 'Attendance' },
  ];

  const menuItems = user.role === 'manager' ? managerMenuItems : foremanMenuItems;

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className={`bg-gradient-to-b from-purple-700 to-blue-800 text-white transition-all duration-300 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-4">
          <div className="flex items-center justify-between mb-8">
            {sidebarOpen && (
              <div className="flex items-center space-x-2">
                <img src={logo}  alt="Company Logo" className="w-16 h-16 object-cover rounded-xl" size={32} />
                <span className="font-bold text-lg">ERP System</span>
              </div>
            )}
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/10 rounded">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                  currentView === item.id ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <item.icon size={20} />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white/10 rounded-lg p-4 flex-1">
              {sidebarOpen && (
                <>
                  <div className="font-semibold">{user.full_name}</div>
                  <div className="text-sm text-white/70 capitalize">{user.role}</div>
                </>
              )}
            </div>
            <Notifications user={user} />
          </div>
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 bg-red-500/0 hover:bg-red-500/0 rounded-lg transition"
          >
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <div className="p-8">
          {currentView === 'manager-dashboard' && <ManagerDashboard />}
          {currentView === 'manager-projects' && <ManagerProjects />}
          {currentView === 'manager-tasks' && <ManagerTasks />}
          {currentView === 'manager-materials' && <ManagerMaterials />}
          {currentView === 'manager-payments' && <ManagerPayments />}
          {currentView === 'manager-attendance' && <ManagerAttendance />}
          {currentView === 'foreman-dashboard' && <ForemanDashboard />}
          {currentView === 'foreman-projects' && <ForemanProjects />}
          {currentView === 'foreman-tasks' && <ForemanTasks />}
          {currentView === 'foreman-materials' && <ForemanMaterials />}
          {currentView === 'foreman-attendance' && <ForemanAttendance />}
        </div>
      </main>
    </div>
  );
}

// MANAGER DASHBOARD (INLINE STATS)
function ManagerDashboardStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Load stats error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Manager Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={Building2} label="Active Projects" value={stats?.active_projects || 0} color="blue" />
        <StatCard icon={ClipboardList} label="Pending Tasks" value={stats?.pending_tasks || 0} color="yellow" />
        <StatCard icon={Users} label="Active Foremen" value={stats?.active_foremen || 0} color="green" />
        <StatCard icon={DollarSign} label="Total Budget" value={`$${(stats?.total_budget || 0).toLocaleString()}`} color="purple" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Package className="mr-2" size={20} />
            Pending Material Requests
          </h3>
          <div className="text-3xl font-bold text-orange-600">{stats?.pending_material_requests || 0}</div>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <DollarSign className="mr-2" size={20} />
            Pending Payment Requests
          </h3>
          <div className="text-3xl font-bold text-green-600">{stats?.pending_payment_requests || 0}</div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }) {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    yellow: 'bg-yellow-100 text-yellow-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{label}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

// MANAGER PROJECTS
function ManagerProjects() {
  const [projects, setProjects] = useState([]);
  const [foremen, setForemen] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    name: '', description: '', location: '', site_latitude: '', site_longitude: '',
    budget: '', start_date: '', deadline: '', status: 'planning', foreman_id: ''
  });

  useEffect(() => {
    loadProjects();
    loadForemen();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectAPI.getAll();
      setProjects(response.data.projects);
    } catch (error) {
      console.error('Load projects error:', error);
    }
  };

  const loadForemen = async () => {
    try {
      const response = await dashboardAPI.getForemen();
      setForemen(response.data.foremen);
    } catch (error) {
      console.error('Load foremen error:', error);
    }
  };

  const handleCreate = () => {
    setEditingProject(null);
    setFormData({ name: '', description: '', location: '', site_latitude: '', site_longitude: '', budget: '', start_date: '', deadline: '', status: 'planning', foreman_id: '' });
    setShowModal(true);
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      name: project.name, description: project.description || '', location: project.location,
      site_latitude: project.site_latitude, site_longitude: project.site_longitude,
      budget: project.budget, start_date: project.start_date, deadline: project.deadline,
      status: project.status, foreman_id: project.foreman_id || ''
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      if (editingProject) {
        await projectAPI.update(editingProject.id, formData);
      } else {
        await projectAPI.create(formData);
      }
      setShowModal(false);
      loadProjects();
    } catch (error) {
      alert('Failed to save project');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      await projectAPI.delete(id);
      loadProjects();
    } catch (error) {
      alert('Failed to delete project');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Projects</h1>
        <button onClick={handleCreate} className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          <Plus size={20} />
          <span>New Project</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
                <p className="text-sm text-gray-600">{project.location}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                project.status === 'active' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-800'
              }`}>{project.status}</span>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span className="font-semibold">{Number(project?.progress_percentage ?? 0).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${project.progress_percentage || 0}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Budget</span>
                  <span className="font-semibold">{Number(project?.progress_percentage ?? 0).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className={`h-2 rounded-full ${(project.budget_percentage || 0) > 90 ? 'bg-red-600' : 'bg-green-600'}`} 
                    style={{ width: `${Math.min(project.budget_percentage || 0, 100)}%` }} />
                </div>
              </div>

              <div className="text-sm">
                <span className="text-gray-600">Deadline: </span>
                <span className="font-semibold">{project.days_remaining} days left</span>
              </div>

              <div className="text-sm">
                <span className="text-gray-600">Foreman: </span>
                <span className="font-semibold">{project.foreman_name || 'Not assigned'}</span>
              </div>
            </div>

            <div className="flex space-x-2">
              <button onClick={() => handleEdit(project)} className="flex-1 bg-blue-100 text-blue-600 px-4 py-2 rounded hover:bg-blue-200">
                <Edit size={16} className="inline mr-1" />Edit
              </button>
              <button onClick={() => handleDelete(project.id)} className="flex-1 bg-red-100 text-red-600 px-4 py-2 rounded hover:bg-red-200">
                <Trash2 size={16} className="inline mr-1" />Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">{editingProject ? 'Edit Project' : 'Create Project'}</h2>
              <button onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>

            <div className="space-y-4">
              <input type="text" placeholder="Project Name" value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg" />
              
              <textarea placeholder="Description" value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg" rows="3" />
              
              <input type="text" placeholder="Location" value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg" />
              
              <div className="grid grid-cols-2 gap-4">
                <input type="number" step="0.000001" placeholder="Latitude" value={formData.site_latitude}
                  onChange={(e) => setFormData({...formData, site_latitude: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" />
                <input type="number" step="0.000001" placeholder="Longitude" value={formData.site_longitude}
                  onChange={(e) => setFormData({...formData, site_longitude: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" />
              </div>

              <input type="number" placeholder="Budget" value={formData.budget}
                onChange={(e) => setFormData({...formData, budget: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg" />

              <div className="grid grid-cols-2 gap-4">
                <input type="date" value={formData.start_date}
                  onChange={(e) => setFormData({...formData, start_date: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" />
                <input type="date" value={formData.deadline}
                  onChange={(e) => setFormData({...formData, deadline: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" />
              </div>

              <select value={formData.foreman_id} onChange={(e) => setFormData({...formData, foreman_id: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg">
                <option value="">Select Foreman</option>
                {foremen.map(f => <option key={f.id} value={f.id}>{f.full_name}</option>)}
              </select>
            </div>

            <div className="flex space-x-3 mt-6">
              <button onClick={handleSave} className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                {editingProject ? 'Update' : 'Create'}
              </button>
              <button onClick={() => setShowModal(false)} className="px-6 py-3 border rounded-lg">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// MANAGER TASKS
function ManagerTasks() {
  const [tasks, setTasks] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await taskAPI.getAll();
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Load tasks error:', error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">All Tasks</h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Task</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assigned To</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Proof</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {tasks.map((task) => (
              <tr key={task.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium">{task.title}</div>
                  <div className="text-sm text-gray-500">{task.description}</div>
                </td>
                <td className="px-6 py-4 text-sm">{task.project_name}</td>
                <td className="px-6 py-4 text-sm">{task.assigned_to_name}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                    task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                  }`}>{task.status}</span>
                </td>
                <td className="px-6 py-4">
                  {task.proof_image_path ? (
                    <button onClick={() => setSelectedImage(`http://localhost:5000/api/uploads/task_proofs/${task.proof_image_path}`)}
                      className="text-blue-600 hover:text-blue-800 flex items-center">
                      <Eye size={16} className="mr-1" />View
                    </button>
                  ) : <span className="text-gray-400 text-sm">No proof</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setSelectedImage(null)}>
          <div className="relative max-w-4xl w-full">
            <button onClick={() => setSelectedImage(null)} className="absolute -top-10 right-0 text-white">
              <X size={32} />
            </button>
            <img src={selectedImage} alt="Task Proof" className="w-full h-auto rounded-lg" />
          </div>
        </div>
      )}
    </div>
  );
}

// MANAGER MATERIALS
function ManagerMaterials() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    loadRequests();
  }, []);

  const loadRequests = async () => {
    try {
      const response = await materialAPI.getRequests();
      setRequests(response.data.material_requests);
    } catch (error) {
      console.error('Load requests error:', error);
    }
  };

  const handleApprove = async (id, status) => {
    try {
      let reason = '';
      if (status === 'rejected') {
        reason = prompt('Enter rejection reason:');
        if (!reason) return;
      }
      await materialAPI.approveRequest(id, status, reason);
      loadRequests();
    } catch (error) {
      alert('Failed to update request');
    }
  };

  const pendingRequests = requests.filter(r => r.status === 'pending');

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Material Requests</h1>

      <div className="grid gap-4">
        {pendingRequests.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center text-gray-500">No pending requests</div>
        ) : (
          pendingRequests.map((request) => (
            <div key={request.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold mb-2">{request.material_name}</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><strong>Project:</strong> {request.project_name}</p>
                    <p><strong>Quantity:</strong> {request.quantity} {request.unit}</p>
                    <p><strong>Requested by:</strong> {request.requested_by_name}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => handleApprove(request.id, 'approved')}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                    <Check size={16} className="inline mr-1" />Approve
                  </button>
                  <button onClick={() => handleApprove(request.id, 'rejected')}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                    <XCircle size={16} className="inline mr-1" />Reject
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// MANAGER PAYMENTS
function ManagerPayments() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    loadPayments();
  }, []);

  const loadPayments = async () => {
    try {
      const response = await paymentAPI.getAll();
      setPayments(response.data.payments);
    } catch (error) {
      console.error('Load payments error:', error);
    }
  };

  const handleApprove = async (id, status) => {
    try {
      let reason = '';
      if (status === 'rejected') {
        reason = prompt('Enter rejection reason:');
        if (!reason) return;
      }
      await paymentAPI.approve(id, status, reason);
      loadPayments();
    } catch (error) {
      alert('Failed to update payment');
    }
  };

  const pendingPayments = payments.filter(p => p.status === 'pending');

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Payment Requests</h1>

      <div className="grid gap-4">
        {pendingPayments.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center text-gray-500">No pending payments</div>
        ) : (
          pendingPayments.map((payment) => (
            <div key={payment.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold mb-2">${payment.amount.toLocaleString()}</h3>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><strong>Foreman:</strong> {payment.foreman_name}</p>
                    <p><strong>Project:</strong> {payment.project_name}</p>
                    <p><strong>Type:</strong> {payment.payment_type}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => handleApprove(payment.id, 'approved')}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                    <Check size={16} className="inline mr-1" />Approve
                  </button>
                  <button onClick={() => handleApprove(payment.id, 'rejected')}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                    <XCircle size={16} className="inline mr-1" />Reject
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// MANAGER ATTENDANCE
function ManagerAttendance() {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    try {
      const response = await attendanceAPI.getAll();
      setAttendance(response.data.attendance);
    } catch (error) {
      console.error('Load attendance error:', error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Foremen Attendance</h1>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Foreman</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check-in</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Distance</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {attendance.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium">{record.user_name}</td>
                <td className="px-6 py-4 text-sm">{record.project_name}</td>
                <td className="px-6 py-4 text-sm">{new Date(record.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm">{record.check_in_time}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    record.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>{record.status}</span>
                </td>
                <td className="px-6 py-4 text-sm">{record.distance_from_site}m from site</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// FOREMAN DASHBOARD
function ForemanDashboard() {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsRes, tasksRes] = await Promise.all([
        projectAPI.getAll(),
        taskAPI.getAll()
      ]);
      setProjects(projectsRes.data.projects);
      setTasks(tasksRes.data.tasks);
    } catch (error) {
      console.error('Load data error:', error);
    }
  };

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const inProgressTasks = tasks.filter(t => t.status === 'in_progress');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Foreman Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={Building2} label="My Projects" value={projects.length} color="blue" />
        <StatCard icon={Clock} label="Pending Tasks" value={pendingTasks.length} color="yellow" />
        <StatCard icon={TrendingUp} label="In Progress" value={inProgressTasks.length} color="purple" />
        <StatCard icon={CheckCircle} label="Completed" value={completedTasks.length} color="green" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">My Projects</h3>
          <div className="space-y-3">
            {projects.slice(0, 5).map((project) => (
              <div key={project.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium">{project.name}</div>
                  <div className="text-sm text-gray-600">{project.location}</div>
                </div>
                <span className="text-sm font-semibold text-blue-600">
                  {Number(project?.progress_percentage ?? 0).toFixed(0)}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Tasks</h3>
          <div className="space-y-3">
            {tasks.slice(0, 5).map((task) => (
              <div key={task.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                  <div className="font-medium">{task.title}</div>
                  <div className="text-sm text-gray-600">{task.project_name}</div>
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  task.status === 'completed' ? 'bg-green-100 text-green-800' :
                  task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                  'bg-gray-100 text-gray-800'
                }`}>{task.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// FOREMAN PROJECTS
function ForemanProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await projectAPI.getAll();
      setProjects(response.data.projects);
    } catch (error) {
      console.error('Load projects error:', error);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Projects</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{project.name}</h3>
            <p className="text-gray-600 mb-4">{project.location}</p>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Progress</span>
                  <span className="font-semibold">{Number(project?.progress_percentage ?? 0).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${project.progress_percentage || 0}%` }} />
                </div>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Tasks</span>
                <span className="font-semibold">{project.completed_tasks}/{project.total_tasks} completed</span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Deadline</span>
                <span className="font-semibold">{project.days_remaining} days left</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// FOREMAN TASKS
function ForemanTasks() {
  const [tasks, setTasks] = useState([]);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const [showCamera, setShowCamera] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const response = await taskAPI.getAll();
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Load tasks error:', error);
    }
  };

  const handleUpdateTask = (task) => {
    setSelectedTask(task);
    setNewStatus(task.status);
    setImageFile(null);
    setImagePreview(null);
    setShowUpdateModal(true);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      setShowCamera(false);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setShowCamera(true);
      }
    } catch (error) {
      alert('Camera access denied');
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    
    canvas.toBlob((blob) => {
      const file = new File([blob], `photo_${Date.now()}.jpg`, { type: 'image/jpeg' });
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      
      // Stop camera
      const stream = video.srcObject;
      const tracks = stream.getTracks();
      tracks.forEach(track => track.stop());
      setShowCamera(false);
    }, 'image/jpeg');
  };

  const handleSaveUpdate = async () => {
    if (!selectedTask) return;
    
    setUploading(true);
    try {
      // Update status
      await taskAPI.update(selectedTask.id, { status: newStatus });
      
      // Upload image if selected
      if (imageFile) {
        const formData = new FormData();
        formData.append('image', imageFile);
        await taskAPI.uploadProof(selectedTask.id, formData);
      }
      
      setShowUpdateModal(false);
      loadTasks();
      alert('Task updated successfully!');
    } catch (error) {
      alert('Failed to update task');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-8">My Tasks</h1>

      <div className="grid gap-4">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{task.title}</h3>
                <p className="text-gray-600 mb-3">{task.description}</p>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><strong>Project:</strong> {task.project_name}</p>
                  <p><strong>Priority:</strong> 
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                      task.priority === 'High' ? 'bg-red-100 text-red-800' :
                      task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>{task.priority}</span>
                  </p>
                  <p><strong>Status:</strong> 
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                      task.status === 'completed' ? 'bg-green-100 text-green-800' :
                      task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>{task.status}</span>
                  </p>
                  {task.due_date && <p><strong>Due Date:</strong> {new Date(task.due_date).toLocaleDateString()}</p>}
                </div>
              </div>
              <button
                onClick={() => handleUpdateTask(task)}
                className="ml-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
              >
                <Edit size={16} className="mr-2" />
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      {showUpdateModal && selectedTask && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Update Task: {selectedTask.title}</h2>
              <button onClick={() => setShowUpdateModal(false)}><X size={24} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg">
                  <option value="pending">Pending</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Upload Proof Image</label>
                
                <div className="flex space-x-3 mb-3">
                  <button
                    onClick={() => fileInputRef.current.click()}
                    className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    <Upload size={20} />
                    <span>Choose File</span>
                  </button>
                  
                  <button
                    onClick={startCamera}
                    className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                  >
                    <Camera size={20} />
                    <span>Take Photo</span>
                  </button>
                </div>

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileSelect}
                  accept="image/*"
                  className="hidden"
                />

                {showCamera && (
                  <div className="mb-4">
                    <video ref={videoRef} autoPlay className="w-full rounded-lg mb-2" />
                    <button
                      onClick={capturePhoto}
                      className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                    >
                      Capture Photo
                    </button>
                  </div>
                )}

                {imagePreview && (
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 mb-2">Image Preview:</p>
                    <img src={imagePreview} alt="Preview" className="w-full h-64 object-cover rounded-lg" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={handleSaveUpdate}
                disabled={uploading}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {uploading ? 'Updating...' : 'Save Changes'}
              </button>
              <button
                onClick={() => setShowUpdateModal(false)}
                className="px-6 py-3 border rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// FOREMAN MATERIALS
function ForemanMaterials() {
  const [requests, setRequests] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    project_id: '', material_id: '', quantity: '', unit: '', notes: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [reqRes, matRes, projRes] = await Promise.all([
        materialAPI.getRequests(),
        materialAPI.getAll(),
        projectAPI.getAll()
      ]);
      setRequests(reqRes.data.material_requests);
      setMaterials(matRes.data.materials);
      setProjects(projRes.data.projects);
    } catch (error) {
      console.error('Load data error:', error);
    }
  };

  const handleCreate = () => {
    setFormData({ project_id: '', material_id: '', quantity: '', unit: '', notes: '' });
    setShowModal(true);
  };

  const handleSubmit = async () => {
    try {
      await materialAPI.createRequest(formData);
      setShowModal(false);
      loadData();
      alert('Material request submitted!');
    } catch (error) {
      alert('Failed to submit request');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Material Requests</h1>
        <button onClick={handleCreate} className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          <Plus size={20} />
          <span>New Request</span>
        </button>
      </div>

      <div className="grid gap-4">
        {requests.map((request) => (
          <div key={request.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold mb-2">{request.material_name}</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <p><strong>Project:</strong> {request.project_name}</p>
                  <p><strong>Quantity:</strong> {request.quantity} {request.unit}</p>
                  <p><strong>Date:</strong> {new Date(request.request_date).toLocaleDateString()}</p>
                  {request.notes && <p><strong>Notes:</strong> {request.notes}</p>}
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                request.status === 'approved' ? 'bg-green-100 text-green-800' :
                request.status === 'rejected' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>{request.status}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Request Materials</h2>
              <button onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>

            <div className="space-y-4">
              <select value={formData.project_id} onChange={(e) => setFormData({...formData, project_id: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg">
                <option value="">Select Project</option>
                {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>

              <select value={formData.material_id} onChange={(e) => {
                const mat = materials.find(m => m.id == e.target.value);
                setFormData({...formData, material_id: e.target.value, unit: mat?.unit || ''});
              }} className="w-full px-3 py-2 border rounded-lg">
                <option value="">Select Material</option>
                {materials.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>

              <input type="number" placeholder="Quantity" value={formData.quantity}
                onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg" />

              <input type="text" placeholder="Unit" value={formData.unit}
                onChange={(e) => setFormData({...formData, unit: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg" />

              <textarea placeholder="Notes (optional)" value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                className="w-full px-3 py-2 border rounded-lg" rows="3" />
            </div>

            <div className="flex space-x-3 mt-6">
              <button onClick={handleSubmit} className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
                Submit Request
              </button>
              <button onClick={() => setShowModal(false)} className="px-6 py-3 border rounded-lg">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// FOREMAN ATTENDANCE (WITH GPS VALIDATION)
function ForemanAttendance() {
  const [attendance, setAttendance] = useState([]);
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    project_id: '', date: new Date().toISOString().split('T')[0], status: 'present'
  });
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [attRes, projRes] = await Promise.all([
        attendanceAPI.getAll(),
        projectAPI.getAll()
      ]);
      setAttendance(attRes.data.attendance);
      setProjects(projRes.data.projects);
    } catch (error) {
      console.error('Load data error:', error);
    }
  };

  const handleFileAttendance = () => {
    setFormData({ project_id: '', date: new Date().toISOString().split('T')[0], status: 'present' });
    setLocation(null);
    setLocationError('');
    setShowModal(true);
  };

  const getLocation = async () => {
    setLocationError('');
    try {
      const pos = await getCurrentLocation();
      setLocation(pos);
      alert(`Location captured: ${pos.latitude.toFixed(6)}, ${pos.longitude.toFixed(6)}`);
    } catch (error) {
      setLocationError(error.message);
    }
  };

  const handleSubmit = async () => {
    if (!location) {
      alert('Please capture your GPS location first');
      return;
    }

    setSubmitting(true);
    try {
      await attendanceAPI.file({
        project_id: formData.project_id,
        date: formData.date,
        status: formData.status,
        latitude: location.latitude,
        longitude: location.longitude
      });
      setShowModal(false);
      loadData();
      alert('Attendance filed successfully!');
    } catch (error) {
      const errorMsg = error.response?.data?.error || 'Failed to file attendance';
      const distance = error.response?.data?.distance;
      if (distance) {
        alert(`${errorMsg}\nYou are ${distance}m away from the site. Please go to the construction site.`);
      } else {
        alert(errorMsg);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Attendance</h1>
        <button onClick={handleFileAttendance} className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          <Calendar size={20} />
          <span>File Attendance</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Project</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Check-in</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Distance</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {attendance.map((record) => (
              <tr key={record.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm">{new Date(record.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm">{record.project_name}</td>
                <td className="px-6 py-4 text-sm">{record.check_in_time}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    record.status === 'present' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>{record.status}</span>
                </td>
                <td className="px-6 py-4 text-sm">{record.distance_from_site}m</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">File Attendance</h2>
              <button onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input type="date" value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Project</label>
                <select value={formData.project_id} onChange={(e) => setFormData({...formData, project_id: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg">
                  <option value="">Select Project</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg">
                  <option value="present">Present</option>
                  <option value="absent">Absent</option>
                  <option value="half_day">Half Day</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">GPS Location</label>
                <button
                  onClick={getLocation}
                  className="w-full flex items-center justify-center space-x-2 bg-green-600 text-white px-4 py-3 rounded-lg hover:bg-green-700"
                >
                  <MapPin size={20} />
                  <span>Capture Location</span>
                </button>
                
                {location && (
                  <div className="mt-2 p-3 bg-green-50 rounded-lg text-sm">
                    <p className="font-semibold text-green-800">✓ Location Captured</p>
                    <p className="text-green-700">Lat: {location.latitude.toFixed(6)}</p>
                    <p className="text-green-700">Lng: {location.longitude.toFixed(6)}</p>
                  </div>
                )}
                
                {locationError && (
                  <div className="mt-2 p-3 bg-red-50 rounded-lg text-sm text-red-700">
                    {locationError}
                  </div>
                )}
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={handleSubmit}
                disabled={submitting || !location}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Attendance'}
              </button>
              <button onClick={() => setShowModal(false)} className="px-6 py-3 border rounded-lg">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
