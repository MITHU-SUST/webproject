export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  try { 
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }); 
  } catch { 
    return 'Invalid Date'; 
  }
};