import { Shield, Menu, LogIn, Bell, Search, Sun, Moon, User, Settings, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = ({ user, onLoginClick, onToggleSidebar, onLogout, onThemeChange }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Your complaint has been resolved', time: '5 min ago', read: false },
    { id: 2, message: 'New feature available', time: '1 hour ago', read: true },
    { id: 3, message: 'System maintenance scheduled', time: '2 hours ago', read: true }
  ]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    onThemeChange?.(!isDarkMode);
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setShowNotifications(false);
      setShowUserMenu(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-2xl px-4 sm:px-6 py-3 flex justify-between items-center rounded-b-3xl mb-6 sticky top-0 z-50 backdrop-blur-xl bg-opacity-95 border-b border-white/20">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {user && (
          <button 
            onClick={onToggleSidebar} 
            className="p-3 hover:bg-white/10 rounded-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 hover:scale-105 group"
          >
            <Menu className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        )}
        
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20 shadow-lg">
            <Shield className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-2xl tracking-tight bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              HallManage
            </span>
            <span className="text-xs text-white/70 font-medium">Complaint System</span>
          </div>
        </div>
      </div>

      {/* Search Bar - Only for logged-in users */}
      {user && (
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/60" />
            <input 
              type="text" 
              placeholder="Search complaints..." 
              className="w-full pl-10 pr-4 py-2.5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:bg-white/15 backdrop-blur-sm transition-all duration-300"
            />
          </div>
        </div>
      )}

      {/* Right Section */}
      <div className="flex items-center space-x-3">
        {user ? (
          <>
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110 group"
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-300 group-hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-5 h-5 text-blue-200 group-hover:rotate-12 transition-transform" />
              )}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowNotifications(!showNotifications);
                  setShowUserMenu(false);
                }}
                className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-300 hover:scale-110 relative group"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl py-2 z-50">
                  <div className="flex justify-between items-center px-4 py-2 border-b border-white/20">
                    <h3 className="font-semibold text-gray-800">Notifications</h3>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllAsRead}
                        className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                      >
                        Mark all as read
                      </button>
                    )}
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length > 0 ? (
                      notifications.map(notification => (
                        <div 
                          key={notification.id}
                          className={`px-4 py-3 hover:bg-gray-50/50 transition-colors cursor-pointer border-l-2 ${
                            notification.read ? 'border-transparent' : 'border-indigo-500'
                          }`}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <p className={`text-sm ${notification.read ? 'text-gray-600' : 'text-gray-800 font-medium'}`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">{notification.time}</p>
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-8 text-center text-gray-500">
                        No notifications
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowUserMenu(!showUserMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center space-x-2 p-2 hover:bg-white/10 rounded-2xl transition-all duration-300 group"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-white to-gray-200 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <span className="text-indigo-600 font-bold text-sm">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium">{user.username}</p>
                  <p className="text-xs text-white/70 capitalize">{user.role}</p>
                </div>
              </button>

              {/* User Dropdown Menu */}
              {showUserMenu && (
                <div className="absolute right-0 top-12 w-56 bg-white/95 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl py-2 z-50">
                  <div className="px-4 py-3 border-b border-white/20">
                    <p className="text-sm font-semibold text-gray-800">{user.username}</p>
                    <p className="text-xs text-gray-500 capitalize">{user.role}</p>
                  </div>
                  
                  <button className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50/50 transition-colors">
                    <User className="w-4 h-4 mr-3" />
                    My Profile
                  </button>
                  
                  <button className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50/50 transition-colors">
                    <Settings className="w-4 h-4 mr-3" />
                    Settings
                  </button>
                  
                  <div className="border-t border-white/20 mt-2 pt-2">
                    <button 
                      onClick={onLogout}
                      className="w-full flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50/50 transition-colors"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          /* Login Button for non-logged in users */
          <button 
            onClick={onLoginClick} 
            className="bg-white text-indigo-600 hover:bg-gray-50 font-semibold px-6 py-3 rounded-2xl flex items-center transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 hover:scale-105 group"
          >
            <LogIn className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" /> 
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;