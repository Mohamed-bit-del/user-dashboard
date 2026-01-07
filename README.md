# User Management Dashboard

A modern, full-featured user management dashboard built with React, TypeScript, and Material UI. This application demonstrates best practices in frontend development including state management, authentication, API integration, and responsive UI design.

## Features

### 🔐 Authentication
- Secure login with email/password validation
- Token-based authentication with localStorage persistence
- Protected routes that require authentication
- "Remember Me" functionality for session persistence
- Automatic redirect to login for unauthenticated users

### 📊 Dashboard
- Welcome page with user information
- Clean, responsive layout using Material UI components
- Navigation bar with links to all major sections

### 👥 Users Management
- Fetch and display users from Random User API
- Search functionality (by name, email, city, or country)
- Pagination (10 users per page)
- User detail modal with full information
- Loading states and error handling
- Empty state handling

### 👤 Profile Management
- Edit personal profile information
- Form validation with real-time error feedback
- Fields include:
  - Name
  - Phone
  - Job Title
  - Years of Experience
  - Address
  - Working Hours
- Success notifications via Snackbar
- Optimized with React hooks (useCallback, useMemo)

### 🛡️ Error Handling
- React Error Boundary for graceful error handling
- User-friendly error messages
- Development mode error details
- Recovery options (Try again / Reload page)

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Material UI (MUI)** - UI component library
- **Axios** - HTTP client
- **ESLint** - Code linting

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd user-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## Demo Credentials

Use the following credentials to log in:

- **Email:** `q@quantum.io`
- **Password:** `qTask123#`

> Note: This is a mocked authentication system for demonstration purposes.

## Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build the application for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Architecture Decisions

### State Management (Redux Toolkit)

The application uses Redux Toolkit for centralized state management with three main slices:

- **authSlice**: Handles authentication state, login/logout, and token persistence
- **usersSlice**: Manages users list, search, pagination, and API integration
- **profileSlice**: Handles profile data and form state

**Benefits:**
- Predictable state updates
- Memoized selectors for performance
- Async thunks for API calls
- Type-safe actions and state

### Routing & Protection

- **React Router v7** for client-side routing
- **ProtectedRoute** component wraps authenticated routes
- Automatic redirect to `/login` for unauthenticated access
- Navigation component provides consistent navigation across protected pages

### Component Structure

```
src/
├── app/              # Redux store configuration
├── components/       # Reusable components (Navigation, ErrorBoundary)
├── features/         # Feature-based modules
│   ├── auth/         # Authentication feature
│   ├── users/        # Users management feature
│   └── profile/      # Profile management feature
├── pages/            # Page-level components
├── routes/           # Route protection logic
└── hooks.ts          # Typed Redux hooks
```

### API Integration

- **Random User API** (`https://randomuser.me/api/`) for fetching user data
- Axios for HTTP requests
- Proper error handling with user-friendly messages
- Loading states for better UX

### Performance Optimizations

- **useCallback** for event handlers to prevent unnecessary re-renders
- **useMemo** for expensive computations
- **createSelector** from Redux Toolkit for memoized selectors
- Efficient re-rendering with proper dependency arrays

### Error Handling Strategy

- **ErrorBoundary** component catches React rendering errors
- Graceful fallback UI instead of white screen
- Error logging for debugging
- User-friendly error messages
- Development mode shows detailed error information

### Styling Approach

- **Material UI** for consistent, accessible components
- **sx prop** for component-level styling
- **ThemeProvider** for global theme configuration
- Minimal global CSS (only essential resets)
- Responsive design with Material UI's Grid system

## Project Structure

```
user-dashboard/
├── public/           # Static assets
├── src/
│   ├── app/          # Redux store
│   ├── components/   # Shared components
│   ├── features/     # Feature modules
│   ├── pages/        # Page components
│   ├── routes/       # Route components
│   ├── App.tsx       # Main app component
│   ├── main.tsx      # Application entry point
│   └── hooks.ts      # Custom hooks
├── package.json
├── tsconfig.json
└── vite.config.js
```

## Key Features Implementation

### Authentication Flow

1. User enters credentials on login page
2. Validation occurs client-side
3. Mock authentication checks credentials
4. Tokens stored in localStorage on success
5. Redux state updated with authentication status
6. Redirect to dashboard on success
7. Protected routes check authentication state

### Users List

1. Component mounts and checks if users are loaded
2. Fetches 50 users from Random User API
3. Transforms API response to app's User type
4. Search filters users in real-time (client-side)
5. Pagination displays 10 users per page
6. Clicking "View details" opens modal with full user info

### Profile Editing

1. Form fields bound to Redux state
2. Real-time validation on submit
3. Dispatches saveProfile async thunk
4. Shows loading state during save
5. Success notification via Snackbar
6. Error handling with user feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and intended for evaluation purposes.

## Notes

- Authentication is mocked for demonstration
- User data is fetched from Random User API (external service)
- Profile changes are simulated (not persisted to a backend)
- Error boundary catches React errors but not async errors in event handlers
