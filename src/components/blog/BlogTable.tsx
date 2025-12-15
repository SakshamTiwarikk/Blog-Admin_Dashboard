import { Link } from 'react-router-dom';
import { Edit, Trash2, MoreHorizontal } from 'lucide-react';
import { Blog } from '@/types/blog';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { format } from 'date-fns';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface BlogTableProps {
  blogs: Blog[];
  onDelete: (id: string) => void;
}

export function BlogTable({ blogs, onDelete }: BlogTableProps) {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-card">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border bg-muted/30">
            <th className="text-left py-4 px-4 text-sm font-semibold text-foreground">Blog</th>
            <th className="text-left py-4 px-4 text-sm font-semibold text-foreground hidden md:table-cell">Category</th>
            <th className="text-left py-4 px-4 text-sm font-semibold text-foreground hidden lg:table-cell">Author</th>
            <th className="text-left py-4 px-4 text-sm font-semibold text-foreground hidden sm:table-cell">Status</th>
            <th className="text-left py-4 px-4 text-sm font-semibold text-foreground hidden lg:table-cell">Date</th>
            <th className="text-right py-4 px-4 text-sm font-semibold text-foreground">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {blogs.map((blog) => (
            <tr key={blog.id} className="hover:bg-muted/30 transition-colors animate-fade-in">
              <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                    {blog.image ? (
                      <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                        No img
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground truncate">{blog.title}</p>
                    <p className="text-sm text-muted-foreground truncate max-w-xs">{blog.description}</p>
                  </div>
                </div>
              </td>
              <td className="py-4 px-4 hidden md:table-cell">
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-md">
                  {blog.category}
                </span>
              </td>
              <td className="py-4 px-4 hidden lg:table-cell">
                <span className="text-sm text-foreground">{blog.author}</span>
              </td>
              <td className="py-4 px-4 hidden sm:table-cell">
                <StatusBadge status={blog.status} />
              </td>
              <td className="py-4 px-4 hidden lg:table-cell">
                <span className="text-sm text-muted-foreground">
                  {format(new Date(blog.publishDate), 'MMM dd, yyyy')}
                </span>
              </td>
              <td className="py-4 px-4">
                <div className="relative flex items-center justify-end gap-2">
                  <Link
                    to={`/blogs/edit/${blog.id}`}
                    className="hidden sm:flex p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-lg transition-colors"
                  >
                    <Edit size={18} />
                  </Link>
                  <button
                    onClick={() => onDelete(blog.id)}
                    className="hidden sm:flex p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                  
                  {/* Mobile actions menu */}
                  <div className="relative sm:hidden">
                    <button
                      onClick={() => setOpenMenu(openMenu === blog.id ? null : blog.id)}
                      className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                    {openMenu === blog.id && (
                      <>
                        <div className="fixed inset-0 z-10" onClick={() => setOpenMenu(null)} />
                        <div className="absolute right-0 top-full mt-1 z-20 w-36 bg-card border border-border rounded-lg shadow-lg py-1 animate-scale-in">
                          <Link
                            to={`/blogs/edit/${blog.id}`}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-foreground hover:bg-muted"
                            onClick={() => setOpenMenu(null)}
                          >
                            <Edit size={16} />
                            Edit
                          </Link>
                          <button
                            onClick={() => {
                              onDelete(blog.id);
                              setOpenMenu(null);
                            }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-sm text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 size={16} />
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
