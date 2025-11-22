import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

export const useComplaints = (user) => {
  const [complaints, setComplaints] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchComplaints = async () => {
    if (!user) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const data = await apiService.getComplaints(user.role, user.id);
      const formatted = data.map(c => ({
        id: c.id,
        hallName: c.hall_name,
        roomNumber: c.room_number,
        studentId: c.student_id,
        category: c.category,
        description: c.description,
        status: c.status,
        teacherNote: c.teacher_note,
        userId: c.user_id,
        timestamp: c.created_at,
      }));
      setComplaints(formatted);
    } catch (err) {
      setError('Could not load complaints. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [user]);

  const addComplaint = (newComplaint) => {
    setComplaints(prev => [newComplaint, ...prev]);
  };

  const updateComplaintStatus = async (id, newStatus, note) => {
    const previousComplaints = [...complaints];
    
    // Optimistic update
    setComplaints(prev => 
      prev.map(c => c.id === id ? { ...c, status: newStatus, teacherNote: note } : c)
    );

    try {
      await apiService.updateComplaintStatus(id, { status: newStatus, teacherNote: note });
    } catch (err) {
      // Revert on error
      setComplaints(previousComplaints);
      throw new Error("Failed to update status");
    }
  };

  return {
    complaints,
    isLoading,
    error,
    addComplaint,
    updateComplaintStatus,
    refetch: fetchComplaints
  };
};