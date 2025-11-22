import { X, Shield, LogOut } from 'lucide-react';
import { MENU_ITEMS } from '../../constants';
import * as Icons from 'lucide-react';

const Sidebar = ({ isOpen, onClose, activeTab, setActiveTab, user, onLogout }) => {
  const getIcon = (iconName) => {
    const IconComponent = Icons[iconName];
    return IconComponent ? <IconComponent className="w-5 h-5" /> : null;
  };

  return (
    <>
      {/* Overlay with only blur effect (no dark background) */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 transition-all duration-300"
          onClick={onClose}
        >
          {/* This creates the blur effect on the main content behind */}
          <div className="w-full h-full backdrop-blur-sm bg-transparent"></div>
        </div>
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-2xl">
          <h2 className="text-xl font-bold flex items-center">
            <Shield className="w-6 h-6 mr-3" /> Menu
          </h2>
          <button onClick={onClose} className="hover:bg-white/10 p-2 rounded-xl transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => { setActiveTab(item.id); onClose(); }}
              className={`w-full flex items-center px-4 py-4 rounded-xl transition-all duration-200 ${
                activeTab === item.id 
                ? 'bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 font-semibold shadow-md border border-indigo-100' 
                : 'text-gray-600 hover:bg-gray-50 hover:shadow-sm hover:border hover:border-gray-100'
              }`}
            >
              <span className="mr-4">{getIcon(item.icon)}</span>
              <span className="text-lg">{item.label}</span>
            </button>
          ))}
        </div>

        {user && (
          <div className="absolute bottom-0 w-full p-6 border-t bg-gray-50">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-900">{user.username}</p>
                <p className="text-xs text-gray-500 capitalize">{user.role}</p>
              </div>
            </div>
            <button 
              onClick={() => { onLogout(); onClose(); }}
              className="w-full flex items-center justify-center px-4 py-3 border border-transparent text-sm font-semibold rounded-xl text-red-700 bg-red-50 hover:bg-red-100 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default Sidebar;