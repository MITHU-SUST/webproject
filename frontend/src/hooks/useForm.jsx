import { useState } from 'react';

export const useForm = (initialState) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const resetForm = () => {
    setFormData(initialState);
    setErrors({});
  };

  const validateField = (field, value) => {
    const newErrors = { ...errors };
    
    switch (field) {
      case 'studentId':
        if (!value.trim()) {
          newErrors.studentId = 'Student ID is required';
        } else if (!/^\d+$/.test(value.trim())) {
          newErrors.studentId = 'Student ID should contain only numbers';
        }
        break;
      case 'roomNumber':
        if (!value.trim()) {
          newErrors.roomNumber = 'Room number is required';
        }
        break;
      case 'description':
        if (!value.trim()) {
          newErrors.description = 'Description is required';
        } else if (value.trim().length < 10) {
          newErrors.description = 'Description should be at least 10 characters';
        }
        break;
      default:
        break;
    }

    setErrors(newErrors);
    return !newErrors[field];
  };

  const validateForm = () => {
    let isValid = true;
    Object.keys(formData).forEach(field => {
      if (field !== 'hallName' && field !== 'category') {
        if (!validateField(field, formData[field])) {
          isValid = false;
        }
      }
    });
    return isValid;
  };

  return {
    formData,
    errors,
    handleChange,
    resetForm,
    validateForm,
    validateField
  };
};