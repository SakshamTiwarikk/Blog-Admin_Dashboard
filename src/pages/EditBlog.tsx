import { useNavigate, useParams } from 'react-router-dom';
import { useBlogContext } from '@/context/BlogContext';
import { BlogForm } from '@/components/blog/BlogForm';
import { BlogFormData } from '@/types/blog';
import { toast } from 'sonner';
import { EmptyState } from '@/components/ui/EmptyState';
import { FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EditBlog() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getBlogById, updateBlog } = useBlogContext();

  const blog = id ? getBlogById(id) : undefined;

  const handleSubmit = (data: BlogFormData) => {
    if (id) {
      updateBlog(id, data);
      toast.success('Blog updated successfully!');
      navigate('/blogs');
    }
  };

  if (!blog) {
    return (
      <EmptyState
        icon={FileText}
        title="Blog not found"
        description="The blog you're looking for doesn't exist or has been deleted."
        action={
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Back to Blogs
          </Link>
        }
      />
    );
  }

  const initialData: BlogFormData = {
    title: blog.title,
    description: blog.description,
    category: blog.category,
    author: blog.author,
    image: blog.image,
    publishDate: blog.publishDate,
    status: blog.status,
  };

  return (
    <div className="max-w-7xl">
      <div className="mb-8">
        <p className="text-muted-foreground">
          Update the blog details below.
        </p>
      </div>
      <BlogForm initialData={initialData} onSubmit={handleSubmit} isEditing />
    </div>
  );
}
