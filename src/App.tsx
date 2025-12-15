import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BlogProvider } from "./context/BlogContext";
import { AdminLayout } from "./components/layout/AdminLayout";
import Index from "./pages/Index";
import BlogList from "./pages/BlogList";
import CreateBlog from "./pages/CreateBlog";
import EditBlog from "./pages/EditBlog";
import Trash from "./pages/Trash";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <BrowserRouter>
        <BlogProvider>
          <AdminLayout>
            <Toaster />
            <Sonner />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/blogs" element={<BlogList />} />
              <Route path="/blogs/new" element={<CreateBlog />} />
              <Route path="/blogs/edit/:id" element={<EditBlog />} />
              <Route path="/trash" element={<Trash />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AdminLayout>
        </BlogProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
