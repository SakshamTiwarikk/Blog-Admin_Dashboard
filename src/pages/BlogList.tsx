import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Grid, List, FileText } from 'lucide-react';
import { useBlogContext } from '@/context/BlogContext';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogTable } from '@/components/blog/BlogTable';
import { SearchFilter } from '@/components/ui/SearchFilter';
import { Pagination } from '@/components/ui/BlogPagination';
import { EmptyState } from '@/components/ui/EmptyState';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { cn } from '@/lib/utils';

type ViewMode = 'grid' | 'table';

export default function BlogList() {
  const {
    blogs,
    filters,
    setFilters,
    pagination,
    setPagination,
    totalPages,
    uniqueAuthors,
    softDeleteBlog,
    counts,
  } = useBlogContext();

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handlePageChange = (page: number) => {
    setPagination(prev => ({ ...prev, currentPage: page }));
  };

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setPagination(prev => ({ ...prev, itemsPerPage, currentPage: 1 }));
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      softDeleteBlog(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-muted-foreground">
            {pagination.totalItems} blog{pagination.totalItems !== 1 ? 's' : ''} found
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-card border border-border rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={cn(
                "p-2 rounded-md transition-colors",
                viewMode === 'grid' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
              aria-label="Grid view"
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={cn(
                "p-2 rounded-md transition-colors",
                viewMode === 'table' ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
              aria-label="Table view"
            >
              <List size={18} />
            </button>
          </div>
          <Link
            to="/blogs/new"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-sm"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Create Blog</span>
          </Link>
        </div>
      </div>

      {/* Search & Filters */}
      <SearchFilter
        filters={filters}
        onFilterChange={setFilters}
        authors={uniqueAuthors}
      />

      {/* Content */}
      {blogs.length > 0 ? (
        <>
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} onDelete={handleDelete} />
              ))}
            </div>
          ) : (
            <BlogTable blogs={blogs} onDelete={handleDelete} />
          )}
          
          <Pagination
            pagination={pagination}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            onItemsPerPageChange={handleItemsPerPageChange}
          />
        </>
      ) : counts.total === 0 ? (
        <EmptyState
          icon={FileText}
          title="No blogs yet"
          description="Create your first blog post to get started. Share your thoughts with the world!"
          action={
            <Link
              to="/blogs/new"
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              <Plus size={18} />
              Create Your First Blog
            </Link>
          }
        />
      ) : (
        <EmptyState
          icon={FileText}
          title="No results found"
          description="No blogs match your current filters. Try adjusting your search criteria."
          action={
            <button
              onClick={() => setFilters({ search: '', category: '', status: '', author: '' })}
              className="text-primary hover:underline"
            >
              Clear all filters
            </button>
          }
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Move to Trash"
        message={
          <span>
            This blog will be moved to trash and automatically deleted after 30 days. 
            You can restore it from trash anytime before that.
          </span>
        }
        confirmText="Move to Trash"
        variant="danger"
        icon="trash"
      />
    </div>
  );
}
