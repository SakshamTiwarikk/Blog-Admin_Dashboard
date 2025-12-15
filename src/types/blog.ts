export interface Blog {
  id: string;
  title: string;
  description: string;
  category: string;
  author: string;
  image: string;
  publishDate: string;
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
  updatedAt: string;
  deletedAt?: string; // For soft delete
}

export interface BlogFormData {
  title: string;
  description: string;
  category: string;
  author: string;
  image: string;
  publishDate: string;
  status: 'draft' | 'published' | 'archived';
}

export interface BlogFilters {
  search: string;
  category: string;
  status: string;
  author: string;
}

export interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  totalItems: number;
}

export const CATEGORIES = [
  'Technology',
  'Design',
  'Business',
  'Marketing',
  'Development',
  'Lifestyle',
] as const;

export const STATUSES = ['draft', 'published', 'archived'] as const;

export const DEFAULT_BLOG_FORM: BlogFormData = {
  title: '',
  description: '',
  category: '',
  author: '',
  image: '',
  publishDate: new Date().toISOString().split('T')[0],
  status: 'draft',
};
