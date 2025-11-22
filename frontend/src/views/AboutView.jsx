import { Info, Shield, Zap, Users, Bell } from 'lucide-react';

const AboutView = () => (
  <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl p-8">
    <div className="text-center mb-12">
      <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
        <Shield className="w-10 h-10 text-white" />
      </div>
      <h2 className="text-4xl font-bold text-gray-800 mb-4">About HallManage</h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
        A modern, efficient complaint management system designed to bridge the gap between 
        students and hall administration with real-time communication and tracking.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border-2 border-indigo-100">
        <Zap className="w-12 h-12 text-indigo-500 mb-4" />
        <h3 className="text-xl font-bold text-gray-800 mb-3">Lightning Fast</h3>
        <p className="text-gray-600">Submit and track complaints in real-time with instant status updates.</p>
      </div>
      
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-green-100">
        <Users className="w-12 h-12 text-green-500 mb-4" />
        <h3 className="text-xl font-bold text-gray-800 mb-3">Role-Based Access</h3>
        <p className="text-gray-600">Different interfaces for Students and Teachers with appropriate permissions.</p>
      </div>
      
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-2xl border-2 border-blue-100">
        <Bell className="w-12 h-12 text-blue-500 mb-4" />
        <h3 className="text-xl font-bold text-gray-800 mb-3">Smart Notifications</h3>
        <p className="text-gray-600">Get notified about status changes and important updates.</p>
      </div>
      
      <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-2xl border-2 border-orange-100">
        <Shield className="w-12 h-12 text-orange-500 mb-4" />
        <h3 className="text-xl font-bold text-gray-800 mb-3">Secure & Reliable</h3>
        <p className="text-gray-600">Your data is protected with enterprise-grade security measures.</p>
      </div>
    </div>

    <div className="bg-gray-50 p-6 rounded-2xl border-2 border-gray-200">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Technology Stack</h3>
      <div className="flex justify-center space-x-8 text-sm text-gray-600">
        <span className="bg-white px-4 py-2 rounded-full shadow-sm">React.js</span>
        <span className="bg-white px-4 py-2 rounded-full shadow-sm">Node.js</span>
        <span className="bg-white px-4 py-2 rounded-full shadow-sm">PostgreSQL</span>
        <span className="bg-white px-4 py-2 rounded-full shadow-sm">Tailwind CSS</span>
      </div>
    </div>

    <p className="text-center text-gray-400 text-sm mt-8 pt-6 border-t">
      Version 2.0.0 | Built with ❤️ for better hostel management
    </p>
  </div>
);

export default AboutView;