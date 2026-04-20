# Study Companion

A comprehensive web application designed to help students manage their studies effectively. Study Companion provides tools for organizing subjects, managing study tasks, tracking topics, and scheduling revisions with AI-powered assistance.

## Features

### 📚 Subject Management

- Create and organize multiple study subjects
- Track subjects with custom metadata
- Categorize topics within subjects

### 📝 Topic Management

- Add topics to subjects
- Track learning progress through different status levels (Not Started, In Progress, Completed)
- Automatic revision task generation when topics are marked as completed

### ✅ Task Management

- Create study tasks with priorities (Low, Medium, High)
- Set deadlines for tasks
- Filter tasks by subject, priority, and status
- Search tasks in real-time with debounced search
- Track task completion and revision status
- Sort tasks by deadline, priority, or date created

### 🔄 Revision Management

- Automatic revision scheduling (3 days after topic completion)
- Track revision progress
- View revision cards with key information
- Spaced repetition support

### 📊 Dashboard

- Overview of study statistics
- Progress visualization
- Quick access to key metrics
- Recent activity tracking

### 🤖 AI Tools

- AI-powered study assistance
- Integration with AI services for enhanced learning

### 📅 Calendar & Scheduling

- Interactive calendar for deadline visualization
- Plan study schedule effectively

## Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, PostCSS
- **Form Management**: React Hook Form with Yup validation
- **Routing**: React Router v7
- **UI Components**: React Icons, Framer Motion
- **Data Visualization**: Recharts
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Date Handling**: date-fns
- **Storage**: Browser LocalStorage

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Layout/         # Layout components (Navbar, Sidebar, PageWrapper)
│   ├── TaskManagement/ # Task-related components
│   ├── SubjectManagement/ # Subject and topic components
│   └── RevisionManagement/ # Revision components
├── context/            # React Context for state management
├── pages/              # Page components for routing
├── hooks/              # Custom React hooks
├── services/           # API and utility services
└── assets/             # Static assets
```

## Getting Started

### Prerequisites

- Node.js 16 or higher
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd Study Companion
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## Data Persistence

Study Companion uses browser LocalStorage to persist data, including:

- Subjects and topics
- Tasks and deadlines
- Revision schedules
- Progress tracking

This means your data is saved automatically and persists across sessions.

## Custom Hooks

The project includes custom hooks for common functionality:

- `useSubjects()` - Subject management
- `useTasks()` - Task management
- `useProgress()` - Progress tracking
- `useDebounce()` - Debounced search and filters

## Pages

- **Dashboard** - Overview of study progress and statistics
- **Subjects** - Manage all subjects and topics
- **Tasks** - View and manage study tasks with filters and sorting
- **Revision** - Track and manage revision schedules
- **AI Tools** - Access AI-powered study assistance

## Browser Support

Study Companion works on all modern browsers that support:

- ES6+ JavaScript
- CSS Grid and Flexbox
- LocalStorage API

## Contributing

This is an academic project. Feel free to fork and customize for your needs.

## License

This project is open source and available for educational purposes.
