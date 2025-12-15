import { Link } from 'react-router-dom';
import { FileText, Edit, Clock, Archive, Trash2, Plus, TrendingUp } from 'lucide-react';
import { useBlogContext } from '@/context/BlogContext';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const statCards = [
  { key: 'total', label: 'Total Blogs', icon: FileText, color: 'bg-primary/10 text-primary' },
  { key: 'published', label: 'Published', icon: TrendingUp, color: 'bg-success/10 text-success' },
  { key: 'draft', label: 'Drafts', icon: Edit, color: 'bg-warning/10 text-warning' },
  { key: 'archived', label: 'Archived', icon: Archive, color: 'bg-muted text-muted-foreground' },
] as const;

export default function Dashboard() {
  const { counts, allBlogs, trash } = useBlogContext();

  const recentBlogs = [...allBlogs]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Welcome back!</h2>
          <p className="text-muted-foreground">Here's what's happening with your blog today.</p>
        </div>
        <Link
          to="/blogs/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-sm"
        >
          <Plus size={18} />
          Create Blog
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, index) => (
          <div
            key={stat.key}
            className="p-6 bg-card rounded-xl border border-border hover:shadow-md transition-shadow animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-lg", stat.color)}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-3xl font-bold text-foreground">{counts[stat.key]}</p>
            <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Trash Notice */}
      {counts.trash > 0 && (
        <div className="flex items-center justify-between p-4 bg-destructive/10 border border-destructive/20 rounded-lg animate-fade-in">
          <div className="flex items-center gap-3">
            <Trash2 size={20} className="text-destructive" />
            <span className="text-sm text-foreground">
              You have <strong>{counts.trash}</strong> item{counts.trash > 1 ? 's' : ''} in trash. 
              Items are auto-deleted after 30 days.
            </span>
          </div>
          <Link
            to="/trash"
            className="text-sm font-medium text-destructive hover:underline"
          >
            View Trash
          </Link>
        </div>
      )}

      {/* Recent Blogs */}
      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Recent Activity</h3>
          <Link
            to="/blogs"
            className="text-sm text-primary hover:underline"
          >
            View all
          </Link>
        </div>
        
        {recentBlogs.length > 0 ? (
          <div className="divide-y divide-border">
            {recentBlogs.map((blog, index) => (
              <div
                key={blog.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-muted/30 transition-colors animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                  {blog.image ? (
                    <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText size={20} className="text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{blog.title}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                    <Clock size={12} />
                    <span>Updated {format(new Date(blog.updatedAt), 'MMM dd, yyyy')}</span>
                    <span className="px-1.5 py-0.5 bg-muted rounded text-xs">
                      {blog.status}
                    </span>
                  </div>
                </div>
                <Link
                  to={`/blogs/edit/${blog.id}`}
                  className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-lg transition-colors"
                >
                  <Edit size={16} />
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-12 text-center">
            <FileText size={40} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No blogs yet. Create your first one!</p>
            <Link
              to="/blogs/new"
              className="inline-flex items-center gap-2 mt-4 text-primary hover:underline"
            >
              <Plus size={16} />
              Create Blog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
