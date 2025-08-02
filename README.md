# Todo Frontend

A modern, responsive Todo List application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- ✅ **Modern UI/UX**: Clean, responsive design with smooth animations
- ✅ **Task Management**: Create, edit, toggle completion, and delete tasks
- ✅ **Color Coding**: Assign different colors to tasks for better organization
- ✅ **Real-time Updates**: Instant feedback for all user actions
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Responsive Design**: Works perfectly on desktop, tablet, and mobile

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **State Management**: React Hooks

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Backend API running (see backend README)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Configuration

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

### 3. Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### 4. Production Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page (task list)
│   ├── tasks/
│   │   ├── create/        # Create task page
│   │   └── [id]/edit/     # Edit task page
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── TaskCard.tsx       # Individual task display
│   └── TaskForm.tsx       # Create/edit task form
├── lib/                   # Utility libraries
│   └── api.ts            # API client
└── types/                # TypeScript type definitions
    └── task.ts           # Task-related types
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## API Integration

The frontend communicates with the backend API through the `api.ts` file. Make sure the backend is running on the correct port (default: 3001).

## Features Overview

### Home Page (`/`)
- Displays all tasks in a clean card layout
- Shows task summary (total tasks, completed count)
- Toggle task completion with a single click
- Edit and delete buttons for each task
- Create new task button
- Empty state with call-to-action

### Create Task (`/tasks/create`)
- Form with title input (required)
- Color picker with 7 predefined colors
- Validation and error handling
- Cancel button to return to home

### Edit Task (`/tasks/[id]/edit`)
- Pre-populated form with existing task data
- Same validation and features as create form
- Handles task not found scenarios

## Responsive Design

The application is fully responsive and works great on:
- **Desktop**: Full-featured layout with hover effects
- **Tablet**: Optimized spacing and touch targets
- **Mobile**: Stacked layout with appropriate sizing

## Color System

Tasks can be assigned one of 7 colors:
- Red, Blue, Green, Yellow, Purple, Orange, Pink

Each color has a consistent visual representation throughout the app.

## Error Handling

- Network errors are gracefully handled
- User-friendly error messages
- Loading states for better UX
- Form validation with clear feedback
