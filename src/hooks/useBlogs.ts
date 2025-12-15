import { useState, useEffect, useCallback, useMemo } from 'react';
import { Blog, BlogFormData, BlogFilters, PaginationState } from '@/types/blog';
import { storage } from '@/lib/storage';

const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36);

export function useBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [trash, setTrash] = useState<Blog[]>([]);
  const [filters, setFilters] = useState<BlogFilters>(storage.getFilters());
  const [pagination, setPagination] = useState<PaginationState>(storage.getPagination());
  const [isLoading, setIsLoading] = useState(true);

  // Load initial data
  useEffect(() => {
    setBlogs(storage.getBlogs());
    setTrash(storage.getTrash());
    setIsLoading(false);
    
    // Auto purge on load
    const purgedCount = storage.autoPurge();
    if (purgedCount > 0) {
      setTrash(storage.getTrash());
    }
  }, []);

  // Persist blogs
  useEffect(() => {
    if (!isLoading) {
      storage.setBlogs(blogs);
    }
  }, [blogs, isLoading]);

  // Persist trash
  useEffect(() => {
    if (!isLoading) {
      storage.setTrash(trash);
    }
  }, [trash, isLoading]);

  // Persist filters
  useEffect(() => {
    storage.setFilters(filters);
  }, [filters]);

  // Persist pagination
  useEffect(() => {
    storage.setPagination(pagination);
  }, [pagination]);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return blogs.filter(blog => {
      const matchesSearch = !filters.search || 
        blog.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        blog.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        blog.author.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesCategory = !filters.category || blog.category === filters.category;
      const matchesStatus = !filters.status || blog.status === filters.status;
      const matchesAuthor = !filters.author || blog.author === filters.author;

      return matchesSearch && matchesCategory && matchesStatus && matchesAuthor;
    });
  }, [blogs, filters]);

  // Paginated blogs
  const paginatedBlogs = useMemo(() => {
    const start = (pagination.currentPage - 1) * pagination.itemsPerPage;
    const end = start + pagination.itemsPerPage;
    return filteredBlogs.slice(start, end);
  }, [filteredBlogs, pagination.currentPage, pagination.itemsPerPage]);

  // Total pages
  const totalPages = Math.ceil(filteredBlogs.length / pagination.itemsPerPage);

  // Get unique authors
  const uniqueAuthors = useMemo(() => {
    return [...new Set(blogs.map(blog => blog.author))].filter(Boolean);
  }, [blogs]);

  // CRUD Operations
  const createBlog = useCallback((formData: BlogFormData) => {
    const newBlog: Blog = {
      ...formData,
      id: generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setBlogs(prev => [newBlog, ...prev]);
    return newBlog;
  }, []);

  const updateBlog = useCallback((id: string, formData: BlogFormData) => {
    setBlogs(prev => prev.map(blog => 
      blog.id === id 
        ? { ...blog, ...formData, updatedAt: new Date().toISOString() }
        : blog
    ));
  }, []);

  const softDeleteBlog = useCallback((id: string) => {
    const blog = blogs.find(b => b.id === id);
    if (blog) {
      const trashedBlog = { ...blog, deletedAt: new Date().toISOString() };
      setTrash(prev => [...prev, trashedBlog]);
      setBlogs(prev => prev.filter(b => b.id !== id));
    }
  }, [blogs]);

  const restoreBlog = useCallback((id: string) => {
    const blog = trash.find(b => b.id === id);
    if (blog) {
      const restoredBlog = { ...blog };
      delete restoredBlog.deletedAt;
      setBlogs(prev => [...prev, restoredBlog]);
      setTrash(prev => prev.filter(b => b.id !== id));
    }
  }, [trash]);

  const permanentDeleteBlog = useCallback((id: string) => {
    setTrash(prev => prev.filter(b => b.id !== id));
  }, []);

  const emptyTrash = useCallback(() => {
    setTrash([]);
  }, []);

  const getBlogById = useCallback((id: string) => {
    return blogs.find(b => b.id === id);
  }, [blogs]);

  // Derived counts
  const counts = useMemo(() => ({
    total: blogs.length,
    published: blogs.filter(b => b.status === 'published').length,
    draft: blogs.filter(b => b.status === 'draft').length,
    archived: blogs.filter(b => b.status === 'archived').length,
    trash: trash.length,
  }), [blogs, trash]);

  return {
    blogs: paginatedBlogs,
    allBlogs: blogs,
    trash,
    filters,
    setFilters,
    pagination: { ...pagination, totalItems: filteredBlogs.length },
    setPagination,
    totalPages,
    uniqueAuthors,
    counts,
    isLoading,
    createBlog,
    updateBlog,
    softDeleteBlog,
    restoreBlog,
    permanentDeleteBlog,
    emptyTrash,
    getBlogById,
  };
}
