import React, { createContext, useContext, ReactNode } from 'react';
import { useBlogs } from '@/hooks/useBlogs';
import { Blog, BlogFormData, BlogFilters, PaginationState } from '@/types/blog';

interface BlogContextType {
  blogs: Blog[];
  allBlogs: Blog[];
  trash: Blog[];
  filters: BlogFilters;
  setFilters: React.Dispatch<React.SetStateAction<BlogFilters>>;
  pagination: PaginationState;
  setPagination: React.Dispatch<React.SetStateAction<PaginationState>>;
  totalPages: number;
  uniqueAuthors: string[];
  counts: {
    total: number;
    published: number;
    draft: number;
    archived: number;
    trash: number;
  };
  isLoading: boolean;
  createBlog: (formData: BlogFormData) => Blog;
  updateBlog: (id: string, formData: BlogFormData) => void;
  softDeleteBlog: (id: string) => void;
  restoreBlog: (id: string) => void;
  permanentDeleteBlog: (id: string) => void;
  emptyTrash: () => void;
  getBlogById: (id: string) => Blog | undefined;
}

const BlogContext = createContext<BlogContextType | null>(null);

export function BlogProvider({ children }: { children: ReactNode }) {
  const blogState = useBlogs();

  return (
    <BlogContext.Provider value={blogState}>
      {children}
    </BlogContext.Provider>
  );
}

export function useBlogContext() {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlogContext must be used within a BlogProvider');
  }
  return context;
}
