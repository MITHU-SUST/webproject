import { CheckCircle, Mail, Phone } from 'lucide-react';

const ProfileView = ({ user }) => (
  <div className="max-w-2xl mx-auto bg-white shadow-2xl rounded-2xl p-8">
    <div className="flex flex-col items-center text-center mb-8">
      <div className="w-32 h-32 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-2xl mb-6 border-4 border-white">
        {user.username.charAt(0).toUpperCase()}
      </div>
      <h2 className="text-4xl font-bold text-gray-800 mb-2">{user.username}</h2>
      <span className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide shadow-lg">
        {user.role}
      </span>
    </div>
    
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl border-2 border-indigo-100">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-semibold">Account ID:</span>
          <span className="font-mono font-bold text-gray-800 text-lg">{user.id}</span>
        </div>
      </div>
      
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-green-100">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-semibold">Status:</span>
          <span className="text-green-600 font-bold flex items-center text-lg">
            <CheckCircle className="w-5 h-5 mr-2" /> Active
          </span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm">
          <div className="flex items-center mb-3">
            <Mail className="w-5 h-5 text-indigo-500 mr-3" />
            <span className="font-semibold text-gray-700">Email</span>
          </div>
          <p className="text-gray-600">{user.username}@university.edu</p>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border-2 border-gray-100 shadow-sm">
          <div className="flex items-center mb-3">
            <Phone className="w-5 h-5 text-indigo-500 mr-3" />
            <span className="font-semibold text-gray-700">Contact</span>
          </div>
          <p className="text-gray-600">+880 1XXX-XXXXXX</p>
        </div>
      </div>
    </div>
  </div>
);

export default ProfileView;