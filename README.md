# Task Tracker Application

A comprehensive Task Tracker application built with ReactJS and Redux Toolkit that allows users to manage their daily tasks efficiently.

![Task Tracker Screenshot](./public/ss.png)

## Features

### Core Functionality
- ✅ **Task Management**: Create, read, update, and delete tasks
- ✅ **Task Status**: Toggle completion status of tasks
- ✅ **Filtering**: Filter tasks by status (all, completed, active), priority, and category
- ✅ **Search**: Real-time search functionality to find specific tasks
- ✅ **Categories**: Organize tasks with custom categories/tags
- ✅ **Priority Levels**: Assign priority levels (low, medium, high) to tasks with visual indicators

### Advanced Features
- ✅ **Drag and Drop**: Reorder tasks by dragging and dropping
- ✅ **Data Visualization**: Statistics dashboard with charts showing task completion and priority distribution
- ✅ **Undo/Redo**: History functionality for actions (Ctrl+Z / Ctrl+Y)
- ✅ **Export/Import**: Export tasks to JSON and import from JSON files
- ✅ **Share Tasks**: Mock functionality for sharing tasks (demonstrates collaboration feature)
- ✅ **LocalStorage Persistence**: All tasks are automatically saved to browser's localStorage
- ✅ **Responsive Design**: Mobile-first approach with full responsive layout
- ✅ **Accessibility**: Full keyboard navigation and screen reader support

## Technology Stack

- **React 19**: Modern React with functional components and hooks
- **Redux Toolkit**: State management with Redux Toolkit
- **@dnd-kit**: Drag and drop functionality
- **Recharts**: Data visualization for statistics
- **Vite**: Fast build tool and development server
- **CSS3**: Custom styling with responsive design

## Project Structure

```
task-tracker/
├── src/
│   ├── components/          # React components
│   │   ├── TaskForm.jsx     # Form for creating/editing tasks
│   │   ├── TaskItem.jsx     # Individual task item component
│   │   ├── TaskList.jsx     # List of tasks with drag-and-drop
│   │   ├── Filters.jsx      # Filter controls
│   │   ├── Search.jsx       # Search input component
│   │   ├── Statistics.jsx   # Statistics dashboard
│   │   ├── UndoRedo.jsx     # Undo/Redo controls
│   │   ├── ExportImport.jsx # Export/Import functionality
│   │   └── Share.jsx        # Share functionality (mock)
│   ├── store/               # Redux store configuration
│   │   ├── store.js         # Store setup
│   │   ├── hooks.js         # Typed Redux hooks
│   │   ├── slices/          # Redux slices
│   │   │   ├── tasksSlice.js    # Tasks state management
│   │   │   ├── filtersSlice.js  # Filters state management
│   │   │   └── historySlice.js  # History for undo/redo
│   │   └── middleware/      # Redux middleware
│   │       ├── localStorageMiddleware.js  # Persistence
│   │       └── historyMiddleware.js       # Auto-save history
│   ├── utils/               # Utility functions
│   │   └── taskUtils.js      # Task filtering, statistics, export/import
│   ├── App.jsx              # Main application component
│   ├── App.css              # Application styles
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd task-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   The application will be available at `http://localhost:5173` (or the port shown in the terminal)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage Guide

### Creating a Task
1. Click the "Add Task" button
2. Fill in the task title (required)
3. Optionally add a description, priority level, and category
4. Click "Add Task" to save

### Managing Tasks
- **Complete a task**: Click the checkbox next to the task
- **Edit a task**: Click the edit icon (✏️) on a task
- **Delete a task**: Click the delete icon (🗑️) on a task
- **Reorder tasks**: Drag and drop tasks to reorder them

### Filtering Tasks
- Use the **Status** filter to show all, active, or completed tasks
- Use the **Priority** filter to filter by priority level
- Use the **Category** filter to filter by category
- Click "Clear Filters" to reset all filters

### Searching Tasks
- Type in the search box to find tasks by title or description
- Search is case-insensitive and works in real-time

### Statistics Dashboard
- Click the "Statistics" button to view task statistics
- View total tasks, completion rate, and priority distribution
- Charts show visual representation of your task data

### Undo/Redo
- Click "Undo" to revert the last action
- Click "Redo" to redo an undone action
- Keyboard shortcuts: Ctrl+Z (Undo), Ctrl+Y (Redo)

### Export/Import
- **Export**: Click "Export Tasks" to download your tasks as a JSON file
- **Import**: Click "Import Tasks" and select a JSON file to import tasks

### Share Tasks
- Click "Share Tasks" to generate a shareable link (mock feature)
- The link is automatically copied to your clipboard

## Keyboard Shortcuts

- **Ctrl+Z / Cmd+Z**: Undo last action
- **Ctrl+Y / Cmd+Y**: Redo last action
- **Tab**: Navigate through form fields and buttons
- **Enter**: Submit forms
- **Escape**: Close modals (where applicable)

## Accessibility Features

- Full keyboard navigation support
- ARIA labels for screen readers
- Focus indicators for keyboard users
- Semantic HTML structure
- Color contrast compliance

## State Management

The application uses Redux Toolkit for state management with the following slices:

1. **tasksSlice**: Manages all task-related state
   - Tasks array
   - Next ID counter
   - Actions: addTask, updateTask, deleteTask, toggleTaskStatus, reorderTasks

2. **filtersSlice**: Manages filter state
   - Status filter (all/active/completed)
   - Search query
   - Category filter
   - Priority filter

3. **historySlice**: Manages undo/redo history
   - Past states
   - Present state
   - Future states

## Data Persistence

Tasks are automatically saved to the browser's localStorage. The data persists across browser sessions and page refreshes.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Efficient rendering with React hooks
- Optimized Redux state updates
- Lazy loading for charts
- Minimal re-renders with proper memoization

## Future Enhancements

Potential improvements for future versions:
- User authentication
- Cloud synchronization
- Task due dates and reminders
- Task templates
- Recurring tasks
- Task comments and attachments
- Team collaboration features
- Dark mode theme
- Task tags (multiple tags per task)
- Task dependencies

## License

This project is created as a demonstration of React and Redux capabilities.

## Author

Built as a ReactJS assignment demonstrating proficiency in:
- React functional components and hooks
- Redux Toolkit state management
- Modern JavaScript (ES6+)
- Responsive web design
- Accessibility best practices
- Code organization and best practices

---

**Note**: This is a demonstration project. For production use, consider adding error boundaries, comprehensive testing, and additional security measures.
