import { useState } from 'react';
import { Trash2, RotateCcw, AlertTriangle, Clock } from 'lucide-react';
import { useBlogContext } from '@/context/BlogContext';
import { EmptyState } from '@/components/ui/EmptyState';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { storage } from '@/lib/storage';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function Trash() {
  const { trash, restoreBlog, permanentDeleteBlog, emptyTrash } = useBlogContext();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showEmptyConfirm, setShowEmptyConfirm] = useState(false);

  const handleRestore = (id: string) => {
    restoreBlog(id);
    toast.success('Blog restored successfully!');
  };

  const handlePermanentDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      permanentDeleteBlog(deleteId);
      setDeleteId(null);
      toast.success('Blog permanently deleted');
    }
  };

  const handleEmptyTrash = () => {
    emptyTrash();
    setShowEmptyConfirm(false);
    toast.success('Trash emptied');
  };

  if (trash.length === 0) {
    return (
      <EmptyState
        icon={Trash2}
        title="Trash is empty"
        description="Items you delete will appear here. They'll be automatically removed after 30 days."
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3 p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <AlertTriangle size={20} className="text-warning flex-shrink-0" />
          <p className="text-sm text-foreground">
            Items in trash are automatically deleted after 30 days
          </p>
        </div>
        <button
          onClick={() => setShowEmptyConfirm(true)}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-destructive bg-destructive/10 border border-destructive/20 rounded-lg hover:bg-destructive/20 transition-colors"
        >
          <Trash2 size={16} />
          Empty Trash
        </button>
      </div>

      {/* Trash Items */}
      <div className="space-y-4">
        {trash.map((blog) => {
          const daysLeft = blog.deletedAt ? storage.getDaysUntilPurge(blog.deletedAt) : 30;
          
          return (
            <div
              key={blog.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-card rounded-xl border border-border animate-fade-in"
            >
              <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                {blog.image ? (
                  <img src={blog.image} alt={blog.title} className="w-full h-full object-cover opacity-50" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Trash2 size={20} className="text-muted-foreground" />
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground truncate">{blog.title}</p>
                <p className="text-sm text-muted-foreground truncate">{blog.description}</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="px-2 py-0.5 bg-muted rounded">{blog.category}</span>
                  <span>by {blog.author}</span>
                  {blog.deletedAt && (
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      Deleted {format(new Date(blog.deletedAt), 'MMM dd, yyyy')}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 sm:flex-col sm:items-end">
                <span className={`text-xs font-medium ${daysLeft <= 7 ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {daysLeft} day{daysLeft !== 1 ? 's' : ''} left
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleRestore(blog.id)}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-success bg-success/10 rounded-lg hover:bg-success/20 transition-colors"
                  >
                    <RotateCcw size={14} />
                    Restore
                  </button>
                  <button
                    onClick={() => handlePermanentDelete(blog.id)}
                    className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-destructive bg-destructive/10 rounded-lg hover:bg-destructive/20 transition-colors"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Permanently Delete"
        message="This action cannot be undone. This blog will be permanently deleted from your system."
        confirmText="Delete Forever"
        variant="danger"
        icon="trash"
      />

      {/* Empty Trash Confirmation */}
      <ConfirmDialog
        isOpen={showEmptyConfirm}
        onClose={() => setShowEmptyConfirm(false)}
        onConfirm={handleEmptyTrash}
        title="Empty Trash"
        message={`Are you sure you want to permanently delete all ${trash.length} item${trash.length > 1 ? 's' : ''} in trash? This action cannot be undone.`}
        confirmText="Empty Trash"
        variant="danger"
        icon="trash"
      />
    </div>
  );
}
