import { Link } from 'react-router-dom';
import { Edit, Trash2, Calendar, User } from 'lucide-react';
import { Blog } from '@/types/blog';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { format } from 'date-fns';

interface BlogCardProps {
  blog: Blog;
  onDelete: (id: string) => void;
}

export function BlogCard({ blog, onDelete }: BlogCardProps) {
  return (
    <article className="group bg-card rounded-xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-primary/20 animate-fade-in">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        {blog.image ? (
          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center">
            <span className="text-muted-foreground text-sm">No image</span>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <StatusBadge status={blog.status} />
        </div>
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
          <Link
            to={`/blogs/edit/${blog.id}`}
            className="p-2 bg-card/90 backdrop-blur-sm rounded-lg text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <Edit size={16} />
          </Link>
          <button
            onClick={() => onDelete(blog.id)}
            className="p-2 bg-card/90 backdrop-blur-sm rounded-lg text-foreground hover:bg-destructive hover:text-destructive-foreground transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-md">
            {blog.category}
          </span>
        </div>
        
        <h3 className="text-lg font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {blog.title}
        </h3>
        
        <p className="text-sm text-muted-foreground line-clamp-2">
          {blog.description}
        </p>

        <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <User size={12} />
            <span>{blog.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar size={12} />
            <span>{format(new Date(blog.publishDate), 'MMM dd, yyyy')}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
