import { useState } from 'react';
import { apiService } from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';

const LoginModal = ({ isOpen, onClose, onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const data = await apiService.login({ username, password, role });
      if (data.id) {
        onLoginSuccess(data);
        setUsername('');
        setPassword('');
        onClose();
      } else {
        setError(data.error || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError('Server error. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-white/10 backdrop-blur-md flex justify-center items-center z-50 p-4">
      {/* Enhanced glass morphism effect */}
      <div 
        className="bg-white/20 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl w-full max-w-md relative transform transition-all duration-300 scale-100"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.25) 0%, rgba(255,255,255,0.1) 100%)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), inset 0 1px 0 0 rgba(255, 255, 255, 0.2)'
        }}
      >
        {/* Close button with glass effect */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-white/80 hover:text-white transition-all duration-200 p-2 rounded-xl hover:bg-white/10 backdrop-blur-sm z-10"
          style={{
            backdropFilter: 'blur(10px)'
          }}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        {/* Main content container with subtle background */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 m-1">
          <div className="text-center mb-2">
            <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white text-3xl font-bold">H</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
            <p className="text-gray-500">Sign in to your account</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6 mt-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">Select Role</label>
              <div className="flex space-x-3">
                {['student', 'teacher'].map(r => (
                  <button 
                    key={r} 
                    type="button" 
                    onClick={() => setRole(r)} 
                    className={`flex-1 py-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 capitalize ${
                      role === r 
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white border-transparent shadow-lg transform -translate-y-0.5' 
                      : 'bg-white text-gray-700 border-gray-200 hover:border-indigo-300 hover:shadow-md hover:bg-gray-50'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Username</label>
              <input 
                type="text" 
                required 
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200/50 transition-all duration-200 placeholder-gray-400"
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="Enter your username"
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">Password</label>
              <input 
                type="password" 
                required 
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200/50 transition-all duration-200 placeholder-gray-400"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="Enter your password"
              />
            </div>
            
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm text-center backdrop-blur-sm">
                <div className="flex items-center justify-center space-x-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>{error}</span>
                </div>
              </div>
            )}
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-4 px-4 rounded-xl hover:from-indigo-600 hover:to-purple-600 disabled:from-gray-300 disabled:to-gray-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:transform-none font-semibold flex items-center justify-center relative overflow-hidden group"
            >
              {/* Animated background effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              
              {loading ? (
                <LoadingSpinner size="small" />
              ) : (
                <span className="relative z-10 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Login to Dashboard
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;