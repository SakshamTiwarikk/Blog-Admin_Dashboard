# Blog Admin Dashboard

A production-ready Blog Admin Dashboard built with React, TypeScript, and Tailwind CSS. Features complete CRUD operations, pagination, search & filters, soft delete with auto-purge, and smart form validation.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?logo=vite)

## Features

### Core Functionality
- **CRUD Operations**: Create, Read, Update, and Delete blog posts
- **Rich Form Fields**: Title, Description, Category, Author, Featured Image, Publish Date, Status
- **Image Upload**: Drag & drop with validation (JPG/PNG, max 1MB) and preview
- **Responsive Design**: Fully responsive across all device sizes

### Advanced Features
- **Pagination**: 10 items per page with navigation controls
- **Search & Filters**: Search by title, filter by Category, Status, and Author
- **Soft Delete**: 30-day retention policy with auto-purge
- **Trash Management**: Restore or permanently delete items
- **Smart Save**: Save button disabled until form data changes
- **Unsaved Changes Warning**: Alerts when navigating away with unsaved changes
- **Data Persistence**: All data persisted in LocalStorage

## Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **State Management**: React Context API
- **Storage**: LocalStorage
- **Icons**: Lucide React

## Project Structure

```
src/
├── components/
│   ├── blog/
│   │   ├── BlogCard.tsx        # Blog card for grid view
│   │   ├── BlogForm.tsx        # Create/Edit form component
│   │   └── BlogTable.tsx       # Blog table for list view
│   ├── layout/
│   │   ├── AdminLayout.tsx     # Main layout wrapper
│   │   ├── Header.tsx          # Top header component
│   │   └── Sidebar.tsx         # Navigation sidebar
│   └── ui/                     # Reusable UI components
│       ├── BlogPagination.tsx
│       ├── ConfirmDialog.tsx
│       ├── EmptyState.tsx
│       ├── ImageUpload.tsx
│       ├── SearchFilter.tsx
│       └── StatusBadge.tsx
├── context/
│   └── BlogContext.tsx         # Global blog state management
├── hooks/
│   ├── useBlogs.ts             # Blog CRUD operations hook
│   ├── useFormChange.ts        # Form change tracking hook
│   └── useUnsavedChanges.ts    # Unsaved changes warning hook
├── lib/
│   ├── storage.ts              # LocalStorage utilities
│   └── utils.ts                # Helper functions
├── pages/
│   ├── BlogList.tsx            # Blog listing page
│   ├── CreateBlog.tsx          # Create new blog page
│   ├── Dashboard.tsx           # Dashboard with stats
│   ├── EditBlog.tsx            # Edit blog page
│   ├── Index.tsx               # Root page
│   └── Trash.tsx               # Trash management page
└── types/
    └── blog.ts                 # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd blog-admin-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Usage Guide

### Dashboard
- View total blogs, published/draft counts, and trash items
- See recent activity and quick stats
- Navigate to different sections via sidebar

### Managing Blogs
1. **Create Blog**: Click "New Blog" → Fill form → Click "Save"
2. **Edit Blog**: Click edit icon on any blog → Modify fields → Click "Save"
3. **Delete Blog**: Click delete icon → Confirm deletion (moves to trash)
4. **View Blogs**: Toggle between Grid and Table view

### Search & Filters
- Use the search bar to find blogs by title
- Filter by Category (Technology, Lifestyle, Business, Health, Travel, Food)
- Filter by Status (Published, Draft)
- Filter by Author name

### Trash Management
- Deleted blogs are kept for 30 days
- Restore blogs back to the main list
- Permanently delete to remove forever
- Auto-purge after 30 days

### Smart Form Features
- Save button remains disabled until changes are made
- Warning dialog when navigating away with unsaved changes
- Form validation for required fields
- Image validation (format and size)

## Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)


