import { Blog, BlogFilters, PaginationState } from '@/types/blog';

const STORAGE_KEYS = {
  BLOGS: 'blog_admin_blogs',
  TRASH: 'blog_admin_trash',
  PAGINATION: 'blog_admin_pagination',
  FILTERS: 'blog_admin_filters',
  LAST_PURGE: 'blog_admin_last_purge',
} as const;

// Auto purge after 30 days (in milliseconds)
const PURGE_THRESHOLD = 30 * 24 * 60 * 60 * 1000;

export const storage = {
  // Blogs CRUD
  getBlogs: (): Blog[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BLOGS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  setBlogs: (blogs: Blog[]): void => {
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(blogs));
  },

  // Trash (Soft Delete)
  getTrash: (): Blog[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TRASH);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  setTrash: (blogs: Blog[]): void => {
    localStorage.setItem(STORAGE_KEYS.TRASH, JSON.stringify(blogs));
  },

  // Move to trash (Soft Delete)
  softDelete: (blogId: string): void => {
    const blogs = storage.getBlogs();
    const blogIndex = blogs.findIndex(b => b.id === blogId);
    
    if (blogIndex !== -1) {
      const blog = { ...blogs[blogIndex], deletedAt: new Date().toISOString() };
      const trash = storage.getTrash();
      
      trash.push(blog);
      blogs.splice(blogIndex, 1);
      
      storage.setBlogs(blogs);
      storage.setTrash(trash);
    }
  },

  // Restore from trash
  restore: (blogId: string): void => {
    const trash = storage.getTrash();
    const blogIndex = trash.findIndex(b => b.id === blogId);
    
    if (blogIndex !== -1) {
      const blog = { ...trash[blogIndex] };
      delete blog.deletedAt;
      
      const blogs = storage.getBlogs();
      blogs.push(blog);
      trash.splice(blogIndex, 1);
      
      storage.setBlogs(blogs);
      storage.setTrash(trash);
    }
  },

  // Permanent delete
  permanentDelete: (blogId: string): void => {
    const trash = storage.getTrash();
    const filteredTrash = trash.filter(b => b.id !== blogId);
    storage.setTrash(filteredTrash);
  },

  // Auto purge old trash items
  autoPurge: (): number => {
    const trash = storage.getTrash();
    const now = new Date().getTime();
    
    const remaining = trash.filter(blog => {
      if (!blog.deletedAt) return true;
      const deletedTime = new Date(blog.deletedAt).getTime();
      return now - deletedTime < PURGE_THRESHOLD;
    });
    
    const purgedCount = trash.length - remaining.length;
    
    if (purgedCount > 0) {
      storage.setTrash(remaining);
    }
    
    localStorage.setItem(STORAGE_KEYS.LAST_PURGE, new Date().toISOString());
    
    return purgedCount;
  },

  // Pagination state persistence
  getPagination: (): PaginationState => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PAGINATION);
      return data ? JSON.parse(data) : { currentPage: 1, itemsPerPage: 10, totalItems: 0 };
    } catch {
      return { currentPage: 1, itemsPerPage: 10, totalItems: 0 };
    }
  },

  setPagination: (pagination: PaginationState): void => {
    localStorage.setItem(STORAGE_KEYS.PAGINATION, JSON.stringify(pagination));
  },

  // Filters state persistence
  getFilters: (): BlogFilters => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FILTERS);
      return data ? JSON.parse(data) : { search: '', category: '', status: '', author: '' };
    } catch {
      return { search: '', category: '', status: '', author: '' };
    }
  },

  setFilters: (filters: BlogFilters): void => {
    localStorage.setItem(STORAGE_KEYS.FILTERS, JSON.stringify(filters));
  },

  // Get days until purge for a trashed item
  getDaysUntilPurge: (deletedAt: string): number => {
    const deletedTime = new Date(deletedAt).getTime();
    const now = new Date().getTime();
    const remaining = PURGE_THRESHOLD - (now - deletedTime);
    return Math.max(0, Math.ceil(remaining / (24 * 60 * 60 * 1000)));
  },

  // Clear all data
  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};
