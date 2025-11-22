import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import LoginModal from './components/layout/LoginModal';
import Dashboard from './views/Dashboard';
import ProfileView from './views/ProfileView';
import AboutView from './views/AboutView';
import { useComplaints } from './hooks/useComplaints';
import './styles/globals.css';

const App = () => {
  const [user, setUser] = useState(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const { complaints, isLoading, error, addComplaint, updateComplaintStatus } = useComplaints(user);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleComplaintSubmitted = (newComplaint) => {
    addComplaint(newComplaint);
  };

  const renderContent = () => {
    if (!user) {
      return (
        <div className="text-center py-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-6xl font-extrabold text-gray-800 mb-6 tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Hall Complaint System
            </h1>
            <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
              Transform your hostel experience with our modern complaint management system. 
              Report issues instantly, track progress in real-time, and communicate seamlessly with administration.
            </p>
            <button 
              onClick={() => setIsLoginModalOpen(true)} 
              className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-10 py-4 rounded-xl shadow-2xl hover:from-indigo-600 hover:to-purple-600 transition-all duration-200 font-semibold text-lg flex items-center mx-auto transform hover:-translate-y-1 hover:shadow-3xl"
            >
              <span className="mr-3">🚀</span> Get Started - Login Now
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="font-bold text-gray-800 mb-2">Fast Reporting</h3>
                <p className="text-gray-600 text-sm">Submit complaints in seconds with our intuitive form</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="font-bold text-gray-800 mb-2">Real-time Tracking</h3>
                <p className="text-gray-600 text-sm">Monitor your complaint status with live updates</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100">
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="font-bold text-gray-800 mb-2">Secure & Private</h3>
                <p className="text-gray-600 text-sm">Your data is protected with enterprise security</p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'profile':
        return <ProfileView user={user} />;
      case 'about':
        return <AboutView />;
      default:
        return (
          <Dashboard
            user={user}
            complaints={complaints}
            isLoading={isLoading}
            error={error}
            onUpdateStatus={updateComplaintStatus}
            onComplaintSubmitted={handleComplaintSubmitted}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 font-sans pb-12 relative overflow-x-hidden">
      <Navbar 
        user={user} 
        onLoginClick={() => setIsLoginModalOpen(true)} 
        onToggleSidebar={() => setIsSidebarOpen(true)}
      />
      
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user} 
        onLogout={handleLogout}
      />

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLoginSuccess={handleLoginSuccess} 
      />

      <main className="container mx-auto px-4 space-y-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;