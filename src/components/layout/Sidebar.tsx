import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  Trash2,
  Menu,
  X,
  Newspaper,
} from "lucide-react";
import { useBlogContext } from "@/context/BlogContext";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard },
  { path: "/blogs", label: "All Blogs", icon: FileText },
  { path: "/blogs/new", label: "Create Blog", icon: PlusCircle },
  { path: "/trash", label: "Trash", icon: Trash2 },
];

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { counts } = useBlogContext();

  const toggleSidebar = () => setIsOpen(!isOpen);
  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Menu Button */}
      {!isOpen && (
        <button
          onClick={toggleSidebar}
          className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-sidebar text-sidebar-foreground lg:hidden hover:bg-sidebar-accent transition-colors shadow-lg"
          aria-label="Toggle menu"
        >
          <Menu size={20} strokeWidth={2} />
        </button>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-screen w-64 bg-sidebar transition-transform duration-300 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-6 border-b border-sidebar-border">
            <div className="p-2 rounded-lg bg-sidebar-primary">
              <Newspaper
                size={24}
                className="text-sidebar-primary-foreground"
              />
            </div>
            <span className="text-xl font-bold text-sidebar-foreground">
              BlogAdmin
            </span>
            <button
              onClick={closeSidebar}
              className="ml-auto p-1 rounded-lg hover:bg-sidebar-accent transition-colors lg:hidden"
              aria-label="Close sidebar"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto scrollbar-thin">
            {navItems.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path === "/blogs" &&
                  location.pathname.startsWith("/blogs/") &&
                  location.pathname !== "/blogs/new");

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={closeSidebar}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-glow"
                      : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon size={20} className="flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                  {item.path === "/trash" && counts.trash > 0 && (
                    <span className="ml-auto px-2 py-0.5 text-xs font-medium rounded-full bg-destructive/20 text-destructive">
                      {counts.trash}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Stats */}
          <div className="px-4 py-4 border-t border-sidebar-border">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-sidebar-accent">
                <p className="text-xs text-sidebar-muted">Published</p>
                <p className="text-lg font-bold text-sidebar-foreground">
                  {counts.published}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-sidebar-accent">
                <p className="text-xs text-sidebar-muted">Drafts</p>
                <p className="text-lg font-bold text-sidebar-foreground">
                  {counts.draft}
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}