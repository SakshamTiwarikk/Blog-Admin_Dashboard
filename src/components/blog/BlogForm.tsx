import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save, X, AlertCircle } from 'lucide-react';
import { BlogFormData, CATEGORIES, STATUSES, DEFAULT_BLOG_FORM } from '@/types/blog';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { useFormChange } from '@/hooks/useFormChange';
import { useUnsavedChanges } from '@/hooks/useUnsavedChanges';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { cn } from '@/lib/utils';

interface BlogFormProps {
  initialData?: BlogFormData;
  onSubmit: (data: BlogFormData) => void;
  isEditing?: boolean;
}

interface FormErrors {
  title?: string;
  description?: string;
  category?: string;
  author?: string;
  image?: string;
  publishDate?: string;
}

export function BlogForm({ initialData = DEFAULT_BLOG_FORM, onSubmit, isEditing = false }: BlogFormProps) {
  const navigate = useNavigate();
  const { formData, hasChanges, updateField, resetForm, updateOriginal, setFormData } = useFormChange(initialData);
  const { isBlocked, confirmNavigation, cancelNavigation, requestNavigation } = useUnsavedChanges(hasChanges);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Update form when initialData changes (for edit mode)
  useEffect(() => {
    if (isEditing && initialData) {
      updateOriginal(initialData);
    }
  }, [initialData, isEditing, updateOriginal]);

  const validateField = (field: keyof BlogFormData, value: string): string | undefined => {
    switch (field) {
      case 'title':
        if (!value.trim()) return 'Title is required';
        if (value.trim().length < 3) return 'Title must be at least 3 characters';
        if (value.trim().length > 100) return 'Title must be less than 100 characters';
        break;
      case 'description':
        if (!value.trim()) return 'Description is required';
        if (value.trim().length < 10) return 'Description must be at least 10 characters';
        if (value.trim().length > 500) return 'Description must be less than 500 characters';
        break;
      case 'category':
        if (!value) return 'Category is required';
        break;
      case 'author':
        if (!value.trim()) return 'Author is required';
        if (value.trim().length < 2) return 'Author name must be at least 2 characters';
        break;
      case 'publishDate':
        if (!value) return 'Publish date is required';
        break;
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};
    
    (Object.keys(formData) as Array<keyof BlogFormData>).forEach((field) => {
      const error = validateField(field, formData[field]);
      if (error) {
        newErrors[field as keyof FormErrors] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: keyof BlogFormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);

    if (validateForm()) {
      onSubmit(formData);
      updateOriginal(formData);
    }
  };

  const handleCancel = () => {
    if (hasChanges) {
      requestNavigation(() => navigate('/blogs'));
    } else {
      navigate('/blogs');
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="max-w-6xl space-y-6 animate-fade-in">
        {/* Image Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-foreground">
            Featured Image
            <span className="text-muted-foreground ml-1">(JPG/PNG, Max 1MB)</span>
          </label>
          <ImageUpload
            value={formData.image}
            onChange={(value) => updateField('image', value)}
            error={touched.image ? errors.image : undefined}
          />
        </div>

        {/* Title */}
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-foreground">
            Title <span className="text-destructive">*</span>
          </label>
          <input
            id="title"
            type="text"
            value={formData.title}
            onChange={(e) => updateField('title', e.target.value)}
            onBlur={() => handleBlur('title')}
            placeholder="Enter blog title..."
            className={cn(
              "w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all",
              touched.title && errors.title
                ? "border-destructive focus:ring-destructive/30"
                : "border-border focus:ring-ring"
            )}
          />
          {touched.title && errors.title && (
            <p className="flex items-center gap-1 text-sm text-destructive">
              <AlertCircle size={14} />
              {errors.title}
            </p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-foreground">
            Description <span className="text-destructive">*</span>
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => updateField('description', e.target.value)}
            onBlur={() => handleBlur('description')}
            placeholder="Enter blog description..."
            rows={4}
            className={cn(
              "w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all resize-none",
              touched.description && errors.description
                ? "border-destructive focus:ring-destructive/30"
                : "border-border focus:ring-ring"
            )}
          />
          <div className="flex justify-between">
            {touched.description && errors.description ? (
              <p className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle size={14} />
                {errors.description}
              </p>
            ) : (
              <span />
            )}
            <span className="text-xs text-muted-foreground">
              {formData.description.length}/500
            </span>
          </div>
        </div>

        {/* Category & Status */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="category" className="block text-sm font-medium text-foreground">
              Category <span className="text-destructive">*</span>
            </label>
            <select
              id="category"
              value={formData.category}
              onChange={(e) => updateField('category', e.target.value)}
              onBlur={() => handleBlur('category')}
              className={cn(
                "w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 transition-all",
                touched.category && errors.category
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-border focus:ring-ring"
              )}
            >
              <option value="">Select category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {touched.category && errors.category && (
              <p className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle size={14} />
                {errors.category}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="status" className="block text-sm font-medium text-foreground">
              Status
            </label>
            <select
              id="status"
              value={formData.status}
              onChange={(e) => updateField('status', e.target.value as BlogFormData['status'])}
              className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all"
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Author & Publish Date */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="author" className="block text-sm font-medium text-foreground">
              Author <span className="text-destructive">*</span>
            </label>
            <input
              id="author"
              type="text"
              value={formData.author}
              onChange={(e) => updateField('author', e.target.value)}
              onBlur={() => handleBlur('author')}
              placeholder="Enter author name..."
              className={cn(
                "w-full px-4 py-3 rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all",
                touched.author && errors.author
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-border focus:ring-ring"
              )}
            />
            {touched.author && errors.author && (
              <p className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle size={14} />
                {errors.author}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="publishDate" className="block text-sm font-medium text-foreground">
              Publish Date <span className="text-destructive">*</span>
            </label>
            <input
              id="publishDate"
              type="date"
              value={formData.publishDate}
              onChange={(e) => updateField('publishDate', e.target.value)}
              onBlur={() => handleBlur('publishDate')}
              className={cn(
                "w-full px-4 py-3 rounded-lg border bg-background text-foreground focus:outline-none focus:ring-2 transition-all",
                touched.publishDate && errors.publishDate
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-border focus:ring-ring"
              )}
            />
            {touched.publishDate && errors.publishDate && (
              <p className="flex items-center gap-1 text-sm text-destructive">
                <AlertCircle size={14} />
                {errors.publishDate}
              </p>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <X size={18} />
            Cancel
          </button>
          <button
            type="submit"
            disabled={!hasChanges}
            className={cn(
              "flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg transition-all",
              hasChanges
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm"
                : "bg-muted text-muted-foreground cursor-not-allowed"
            )}
          >
            <Save size={18} />
            {isEditing ? 'Update Blog' : 'Create Blog'}
          </button>
        </div>

        {/* Unsaved changes indicator */}
        {hasChanges && (
          <p className="text-sm text-warning flex items-center gap-1 animate-fade-in">
            <AlertCircle size={14} />
            You have unsaved changes
          </p>
        )}
      </form>

      {/* Navigation blocker dialog */}
      <ConfirmDialog
        isOpen={isBlocked}
        onClose={cancelNavigation}
        onConfirm={confirmNavigation}
        title="Unsaved Changes"
        message="You have unsaved changes. Are you sure you want to leave this page? Your changes will be lost."
        confirmText="Leave"
        cancelText="Stay"
        variant="warning"
        icon="warning"
      />
    </>
  );
}
