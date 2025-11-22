import { useState } from 'react';
import { User, Tag, Clock, FileText, CheckCircle, AlertTriangle, ArrowUp, MessageCircle, MoreVertical } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import { formatDate } from '../../utils/helpers';

const ComplaintCard = ({ complaint, userRole, onUpdateStatus }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showActions, setShowActions] = useState(false);

  const URGENCY_COLORS = {
    low: 'text-green-600 bg-green-100 border-green-200',
    medium: 'text-yellow-600 bg-yellow-100 border-yellow-200',
    high: 'text-orange-600 bg-orange-100 border-orange-200',
    critical: 'text-red-600 bg-red-100 border-red-200'
  };

  const URGENCY_ICONS = {
    low: '🟢',
    medium: '🟡', 
    high: '🟠',
    critical: '🔴'
  };

  const handleStatusClick = async (newStatus) => {
    if (complaint.status === newStatus) return;
    
    const note = prompt(`Add a note for changing status to "${newStatus}":`, "");
    if (note !== null) {
      try {
        await onUpdateStatus(complaint.id, newStatus, note);
      } catch (error) {
        alert("Failed to update status. Please try again.");
      }
    }
  };

  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
  };

  const descriptionPreview = complaint.description.length > 150 && !showFullDescription 
    ? complaint.description.substring(0, 150) + '...' 
    : complaint.description;

  return (
    <div className="group p-6 bg-gradient-to-br from-white to-gray-50/50 border-2 border-gray-100 rounded-3xl hover:shadow-2xl transition-all duration-500 hover:border-indigo-100/50 hover:scale-[1.02]">
      {/* Header Section */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-xl font-bold text-gray-800">
              {complaint.hallName} 
            </h3>
            <span className="text-gray-300">•</span>
            <span className="text-lg font-semibold text-indigo-600">
              Room {complaint.roomNumber}
            </span>
            {complaint.urgency && (
              <span className={`px-3 py-1 text-xs font-bold rounded-full border ${URGENCY_COLORS[complaint.urgency]}`}>
                {URGENCY_ICONS[complaint.urgency]} {complaint.urgency.charAt(0).toUpperCase() + complaint.urgency.slice(1)}
              </span>
            )}
          </div>
          
          <div className="flex items-start justify-between">
            <p className="text-gray-600 leading-relaxed">
              {descriptionPreview}
              {complaint.description.length > 150 && (
                <button 
                  onClick={toggleDescription}
                  className="ml-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm"
                >
                  {showFullDescription ? 'Show less' : 'Read more'}
                </button>
              )}
            </p>
            
            <div className="flex items-center space-x-2 ml-4">
              <StatusBadge status={complaint.status} />
              {userRole === 'teacher' && (
                <button 
                  onClick={() => setShowActions(!showActions)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors relative"
                >
                  <MoreVertical className="w-4 h-4 text-gray-400" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Metadata Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="flex items-center bg-blue-50 text-blue-700 px-3 py-2 rounded-xl text-sm font-medium border border-blue-100">
          <User className="w-4 h-4 mr-2" /> 
          ID: {complaint.studentId}
        </span>
        <span className="flex items-center bg-purple-50 text-purple-700 px-3 py-2 rounded-xl text-sm font-medium border border-purple-100">
          <Tag className="w-4 h-4 mr-2" /> 
          {complaint.category}
        </span>
        <span className="flex items-center bg-gray-50 text-gray-700 px-3 py-2 rounded-xl text-sm font-medium border border-gray-100">
          <Clock className="w-4 h-4 mr-2" /> 
          {formatDate(complaint.timestamp)}
        </span>
      </div>

      {/* Teacher Note */}
      {complaint.teacherNote && (
        <div className="mt-4 p-4 bg-gradient-to-r from-yellow-50 to-amber-50 border-l-4 border-yellow-400 rounded-r-2xl shadow-sm">
          <div className="flex items-start">
            <MessageCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <span className="font-bold text-sm text-gray-800 block mb-1">
                Teacher's Note:
              </span>
              <p className="text-gray-700 text-sm leading-relaxed">
                "{complaint.teacherNote}"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons for Teachers */}
      {userRole === 'teacher' && complaint.status !== 'Resolved' && (
        <div className="mt-6 pt-4 border-t border-gray-200/50 flex flex-wrap gap-3 justify-end">
          {complaint.status === 'New' && (
            <button 
              onClick={() => handleStatusClick('In Progress')}
              className="px-5 py-2.5 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center group"
            >
              <AlertTriangle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
              Mark In Progress
            </button>
          )}
          <button 
            onClick={() => handleStatusClick('Resolved')}
            className="px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center group"
          >
            <CheckCircle className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            Resolve & Note
          </button>
        </div>
      )}

      {/* Quick Actions Dropdown */}
      {showActions && userRole === 'teacher' && (
        <div className="absolute right-6 top-20 bg-white border border-gray-200 rounded-2xl shadow-2xl p-2 z-10">
          <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">
            Add Internal Note
          </button>
          <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">
            Assign to Technician
          </button>
          <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors">
            Escalate Issue
          </button>
        </div>
      )}
    </div>
  );
};

export default ComplaintCard;