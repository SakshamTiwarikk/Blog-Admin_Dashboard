import { useState, useEffect, useCallback } from 'react';
import { BlogFormData } from '@/types/blog';

export function useFormChange(initialData: BlogFormData) {
  const [originalData, setOriginalData] = useState<BlogFormData>(initialData);
  const [currentData, setCurrentData] = useState<BlogFormData>(initialData);
  const [hasChanges, setHasChanges] = useState(false);

  // Compare current data with original
  useEffect(() => {
    const isChanged = JSON.stringify(currentData) !== JSON.stringify(originalData);
    setHasChanges(isChanged);
  }, [currentData, originalData]);

  // Reset to original
  const resetForm = useCallback(() => {
    setCurrentData(originalData);
  }, [originalData]);

  // Update original (after save)
  const updateOriginal = useCallback((data: BlogFormData) => {
    setOriginalData(data);
    setCurrentData(data);
    setHasChanges(false);
  }, []);

  // Update field
  const updateField = useCallback(<K extends keyof BlogFormData>(
    field: K, 
    value: BlogFormData[K]
  ) => {
    setCurrentData(prev => ({ ...prev, [field]: value }));
  }, []);

  return {
    formData: currentData,
    hasChanges,
    updateField,
    resetForm,
    updateOriginal,
    setFormData: setCurrentData,
  };
}
