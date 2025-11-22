import { useState, useMemo } from 'react';
import { List, Filter, Search, Download, SortAsc } from 'lucide-react';
import ComplaintCard from './ComplaintCard';
import LoadingSpinner from '../common/LoadingSpinner';

const ComplaintsList = ({ complaints, isLoading, error, userRole, onUpdateStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  const STATUS_OPTIONS = ['all', 'New', 'In Progress', 'Resolved'];
  const CATEGORY_OPTIONS = ['all', 'Plumbing', 'Electrical', 'Furniture', 'Internet/Wi-Fi', 'Cleaning', 'Other'];

  const filteredAndSortedComplaints = useMemo(() => {
    let filtered = complaints.filter(complaint => {
      const matchesSearch = 
        complaint.hallName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        complaint.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || complaint.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || complaint.category === categoryFilter;

      return matchesSearch && matchesStatus && matchesCategory;
    });

    // Sort complaints
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.timestamp) - new Date(a.timestamp);
        case 'oldest':
          return new Date(a.timestamp) - new Date(b.timestamp);
        case 'urgency':
          const urgencyOrder = { critical: 4, high: 3, medium: 2, low: 1 };
          return (urgencyOrder[b.urgency] || 0) - (urgencyOrder[a.urgency] || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [complaints, searchTerm, statusFilter, categoryFilter, sortBy]);

  const stats = useMemo(() => ({
    total: complaints.length,
    new: complaints.filter(c => c.status === 'New').length,
    inProgress: complaints.filter(c => c.status === 'In Progress').length,
    resolved: complaints.filter(c => c.status === 'Resolved').length,
  }), [complaints]);

  if (error) {
    return (
      <div className="text-center p-12 bg-gradient-to-br from-red-50 to-white border-2 border-red-200 rounded-3xl shadow-lg">
        <div className="text-red-500 text-6xl mb-4">⚠️</div>
        <h3 className="text-2xl font-bold text-red-700 mb-3">Unable to Load Complaints</h3>
        <p className="text-red-600 text-lg mb-6">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center p-16 bg-gradient-to-br from-white to-gray-50/50 rounded-3xl shadow-2xl border border-gray-100">
        <LoadingSpinner size="large" />
        <p className="text-gray-600 mt-6 text-xl font-medium">Loading complaints...</p>
        <p className="text-gray-400 mt-2">Please wait while we fetch your data</p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gradient-to-br from-white to-gray-50/50 shadow-2xl rounded-3xl w-full max-w-7xl mx-auto border border-gray-100/50 backdrop-blur-sm">
      {/* Header with Stats */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
        <div className="flex items-center mb-4 lg:mb-0">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg mr-4">
            <List className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              {userRole === 'teacher' ? 'Manage Complaints' : 'My Complaints'}
            </h2>
            <p className="text-gray-500 mt-1">
              {filteredAndSortedComplaints.length} of {stats.total} complaints
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-4">
          <div className="text-center p-3 bg-blue-50 rounded-2xl border border-blue-100 min-w-20">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-xs text-blue-500 font-medium">Total</div>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-2xl border border-red-100 min-w-20">
            <div className="text-2xl font-bold text-red-600">{stats.new}</div>
            <div className="text-xs text-red-500 font-medium">New</div>
          </div>
          <div className="text-center p-3 bg-yellow-50 rounded-2xl border border-yellow-100 min-w-20">
            <div className="text-2xl font-bold text-yellow-600">{stats.inProgress}</div>
            <div className="text-xs text-yellow-500 font-medium">In Progress</div>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-2xl border border-green-100 min-w-20">
            <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
            <div className="text-xs text-green-500 font-medium">Resolved</div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 mb-8 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search complaints..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
          >
            {STATUS_OPTIONS.map(status => (
              <option key={status} value={status}>
                Status: {status === 'all' ? 'All Statuses' : status}
              </option>
            ))}
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
          >
            {CATEGORY_OPTIONS.map(category => (
              <option key={category} value={category}>
                Category: {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="urgency">Sort: By Urgency</option>
          </select>
        </div>
      </div>

      {/* Complaints Grid */}
      <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-4 custom-scrollbar">
        {filteredAndSortedComplaints.length === 0 ? (
          <div className="text-center py-20 bg-gradient-to-br from-gray-50 to-white rounded-3xl border-2 border-dashed border-gray-300">
            <div className="text-8xl mb-6">📝</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">No Complaints Found</h3>
            <p className="text-gray-500 text-lg max-w-md mx-auto mb-6">
              {searchTerm || statusFilter !== 'all' || categoryFilter !== 'all'
                ? 'Try adjusting your filters to see more results.'
                : userRole === 'student' 
                  ? 'Ready to submit your first complaint? Use the form above to get started!' 
                  : 'No complaints have been submitted yet.'}
            </p>
            {(searchTerm || statusFilter !== 'all' || categoryFilter !== 'all') && (
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setCategoryFilter('all');
                }}
                className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-semibold transition-colors"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          filteredAndSortedComplaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              userRole={userRole}
              onUpdateStatus={onUpdateStatus}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ComplaintsList;