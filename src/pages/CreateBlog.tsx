import { useNavigate } from 'react-router-dom';
import { useBlogContext } from '@/context/BlogContext';
import { BlogForm } from '@/components/blog/BlogForm';
import { BlogFormData } from '@/types/blog';
import { toast } from 'sonner';

export default function CreateBlog() {
  const navigate = useNavigate();
  const { createBlog } = useBlogContext();

  const handleSubmit = (data: BlogFormData) => {
    createBlog(data);
    toast.success('Blog created successfully!');
    navigate('/blogs');
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <p className="text-muted-foreground">
          Fill in the details below to create a new blog post.
        </p>
      </div>
      <BlogForm onSubmit={handleSubmit} />
    </div>
  );
}
