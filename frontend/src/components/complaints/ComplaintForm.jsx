import { useState } from 'react';
import { Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { HALL_OPTIONS, CATEGORY_OPTIONS } from '../../constants';
import { apiService } from '../../services/api';
import LoadingSpinner from '../common/LoadingSpinner';
import { useForm } from '../../hooks/useForm';

const ComplaintForm = ({ onComplaintSubmitted, user }) => {
  const { formData, errors, handleChange, resetForm, validateForm } = useForm({
    hallName: HALL_OPTIONS[0],
    roomNumber: '',
    studentId: '',
    category: CATEGORY_OPTIONS[0],
    description: '',
    urgency: 'medium'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  const URGENCY_OPTIONS = [
    { value: 'low', label: 'Low', color: 'text-green-600', bgColor: 'bg-green-100' },
    { value: 'medium', label: 'Medium', color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
    { value: 'high', label: 'High', color: 'text-orange-600', bgColor: 'bg-orange-100' },
    { value: 'critical', label: 'Critical', color: 'text-red-600', bgColor: 'bg-red-100' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setMessage({ 
        text: 'Please fix the errors before submitting.', 
        type: 'error' 
      });
      return;
    }

    setIsSubmitting(true);
    setMessage({ text: '', type: '' });

    const newComplaint = {
      hallName: formData.hallName,
      roomNumber: formData.roomNumber.trim(),
      studentId: formData.studentId.trim(),
      category: formData.category,
      description: formData.description.trim(),
      urgency: formData.urgency,
      userId: user.id,
    };

    try {
      const data = await apiService.createComplaint(newComplaint);
      setMessage({ 
        text: 'Complaint submitted successfully! We will get back to you soon.', 
        type: 'success' 
      });
      resetForm();
      if (onComplaintSubmitted) onComplaintSubmitted(data);
    } catch (error) {
      setMessage({ 
        text: 'Failed to submit complaint. Please try again.', 
        type: 'error' 
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setMessage({ text: '', type: '' }), 5000);
    }
  };

  const getInputClass = (fieldName) => {
    const baseClass = "w-full px-4 py-3 border-2 rounded-xl transition-all duration-300 focus:outline-none focus:ring-2";
    if (errors[fieldName]) {
      return `${baseClass} border-red-300 focus:border-red-500 focus:ring-red-200 bg-red-50`;
    }
    return `${baseClass} border-gray-200 focus:border-indigo-500 focus:ring-indigo-200 hover:border-gray-300`;
  };

  return (
    <div className="p-8 bg-gradient-to-br from-white to-gray-50/50 shadow-2xl rounded-3xl w-full max-w-2xl mx-auto border border-gray-100/50 backdrop-blur-sm">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Send className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
          Submit New Complaint
        </h2>
        <p className="text-gray-500 text-lg">Report issues quickly and get them resolved faster</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Hall & Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700 flex items-center">
              <span>Hall Name</span>
            </label>
            <select 
              value={formData.hallName} 
              onChange={(e) => handleChange('hallName', e.target.value)} 
              className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 hover:border-gray-300"
            >
              {HALL_OPTIONS.map(hall => (
                <option key={hall} value={hall}>{hall}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">Problem Category</label>
            <select 
              value={formData.category} 
              onChange={(e) => handleChange('category', e.target.value)} 
              className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all duration-300 hover:border-gray-300"
            >
              {CATEGORY_OPTIONS.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Student ID & Room Number */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Student ID <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              value={formData.studentId} 
              onChange={(e) => handleChange('studentId', e.target.value)} 
              className={getInputClass('studentId')}
              placeholder="e.g. 2023001" 
              required
            />
            {errors.studentId && (
              <p className="text-red-500 text-sm flex items-center mt-1">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.studentId}
              </p>
            )}
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-semibold text-gray-700">
              Room Number <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              value={formData.roomNumber} 
              onChange={(e) => handleChange('roomNumber', e.target.value)} 
              className={getInputClass('roomNumber')}
              placeholder="e.g. 204" 
              required
            />
            {errors.roomNumber && (
              <p className="text-red-500 text-sm flex items-center mt-1">
                <AlertCircle className="w-4 h-4 mr-1" />
                {errors.roomNumber}
              </p>
            )}
          </div>
        </div>

        {/* Urgency Level */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Urgency Level</label>
          <div className="grid grid-cols-4 gap-3">
            {URGENCY_OPTIONS.map(option => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleChange('urgency', option.value)}
                className={`p-3 rounded-xl border-2 transition-all duration-300 text-sm font-medium ${
                  formData.urgency === option.value
                    ? `${option.bgColor} ${option.color} border-current shadow-md scale-105`
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Description <span className="text-red-500">*</span>
          </label>
          <textarea 
            value={formData.description} 
            onChange={(e) => handleChange('description', e.target.value)} 
            rows="4" 
            className={getInputClass('description')}
            placeholder="Please describe the issue in detail. Include specific locations, symptoms, and when it started..."
            required
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm flex items-center mt-1">
              <AlertCircle className="w-4 h-4 mr-1" />
              {errors.description}
            </p>
          )}
          <p className="text-gray-500 text-sm">
            {formData.description.length}/500 characters
          </p>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`w-full py-4 px-6 rounded-xl text-white font-semibold transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 disabled:transform-none disabled:opacity-50 group ${
            isSubmitting 
            ? 'bg-gray-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600'
          }`}
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <LoadingSpinner size="small" />
              <span className="ml-3">Submitting...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center">
              <Send className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Submit Complaint
            </div>
          )}
        </button>
        
        {/* Message */}
        {message.text && (
          <div className={`p-4 rounded-2xl border-2 transition-all duration-300 ${
            message.type === 'error' 
            ? 'bg-red-50 border-red-200 text-red-700' 
            : 'bg-green-50 border-green-200 text-green-700'
          }`}>
            <div className="flex items-center">
              {message.type === 'error' ? (
                <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0" />
              ) : (
                <CheckCircle2 className="w-5 h-5 mr-3 flex-shrink-0" />
              )}
              <span className="font-medium">{message.text}</span>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default ComplaintForm;