import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { Toaster } from 'react-hot-toast';
import { HelmetProvider } from 'react-helmet-async';

// Store
import { store, persistor } from './store/store';

// Components
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import LoadingSpinner from './components/Common/LoadingSpinner';
import ErrorBoundary from './components/Common/ErrorBoundary';

// Pages
import Login from './pages/Auth/Login';
import ForgotPassword from './pages/Auth/ForgotPassword';
import ResetPassword from './pages/Auth/ResetPassword';

// Student Pages
import StudentDashboard from './pages/Student/Dashboard';
import StudentGrades from './pages/Student/Grades';
import StudentAttendance from './pages/Student/Attendance';
import StudentAssignments from './pages/Student/Assignments';
import StudentCourses from './pages/Student/Courses';
import StudentProfile from './pages/Student/Profile';
import StudentFees from './pages/Student/Fees';

// Faculty Pages
import FacultyDashboard from './pages/Faculty/Dashboard';
import FacultyGrades from './pages/Faculty/Grades';
import FacultyAttendance from './pages/Faculty/Attendance';
import FacultyAssignments from './pages/Faculty/Assignments';
import FacultyCourses from './pages/Faculty/Courses';
import FacultyStudents from './pages/Faculty/Students';
import FacultyProfile from './pages/Faculty/Profile';

// Admin Pages
import AdminDashboard from './pages/Admin/Dashboard';
import AdminStudents from './pages/Admin/Students';
import AdminFaculty from './pages/Admin/Faculty';
import AdminCourses from './pages/Admin/Courses';
import AdminDepartments from './pages/Admin/Departments';
import AdminReports from './pages/Admin/Reports';
import AdminSettings from './pages/Admin/Settings';

// Common Pages
import Messages from './pages/Common/Messages';
import Notifications from './pages/Common/Notifications';
import Calendar from './pages/Common/Calendar';
import NotFound from './pages/Common/NotFound';

// Hooks
import { useAppSelector } from './hooks/redux';

// Theme configuration
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    success: {
      main: '#2e7d32',
      light: '#4caf50',
      dark: '#1b5e20',
    },
    warning: {
      main: '#ed6c02',
      light: '#ff9800',
      dark: '#e65100',
    },
    error: {
      main: '#d32f2f',
      light: '#f44336',
      dark: '#c62828',
    },
    info: {
      main: '#0288d1',
      light: '#03a9f4',
      dark: '#01579b',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 500,
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 500,
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.6,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.43,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
  },
});

// Role-based route component
const RoleBasedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAppSelector((state) => state.auth);
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <Provider store={store}>
          <PersistGate loading={<LoadingSpinner />} persistor={persistor}>
            <ThemeProvider theme={theme}>
              <CssBaseline />
              <Router>
                <div className="App">
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<Login />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password/:token" element={<ResetPassword />} />
                    
                    {/* Protected Routes */}
                    <Route path="/" element={
                      <ProtectedRoute>
                        <Layout />
                      </ProtectedRoute>
                    }>
                      {/* Default redirect based on role */}
                      <Route index element={<Navigate to="/dashboard" replace />} />
                      
                      {/* Student Routes */}
                      <Route path="student" element={<RoleBasedRoute><StudentDashboard /></RoleBasedRoute>} />
                      <Route path="student/dashboard" element={<RoleBasedRoute><StudentDashboard /></RoleBasedRoute>} />
                      <Route path="student/grades" element={<RoleBasedRoute><StudentGrades /></RoleBasedRoute>} />
                      <Route path="student/attendance" element={<RoleBasedRoute><StudentAttendance /></RoleBasedRoute>} />
                      <Route path="student/assignments" element={<RoleBasedRoute><StudentAssignments /></RoleBasedRoute>} />
                      <Route path="student/courses" element={<RoleBasedRoute><StudentCourses /></RoleBasedRoute>} />
                      <Route path="student/fees" element={<RoleBasedRoute><StudentFees /></RoleBasedRoute>} />
                      <Route path="student/profile" element={<RoleBasedRoute><StudentProfile /></RoleBasedRoute>} />
                      
                      {/* Faculty Routes */}
                      <Route path="faculty" element={<RoleBasedRoute><FacultyDashboard /></RoleBasedRoute>} />
                      <Route path="faculty/dashboard" element={<RoleBasedRoute><FacultyDashboard /></RoleBasedRoute>} />
                      <Route path="faculty/grades" element={<RoleBasedRoute><FacultyGrades /></RoleBasedRoute>} />
                      <Route path="faculty/attendance" element={<RoleBasedRoute><FacultyAttendance /></RoleBasedRoute>} />
                      <Route path="faculty/assignments" element={<RoleBasedRoute><FacultyAssignments /></RoleBasedRoute>} />
                      <Route path="faculty/courses" element={<RoleBasedRoute><FacultyCourses /></RoleBasedRoute>} />
                      <Route path="faculty/students" element={<RoleBasedRoute><FacultyStudents /></RoleBasedRoute>} />
                      <Route path="faculty/profile" element={<RoleBasedRoute><FacultyProfile /></RoleBasedRoute>} />
                      
                      {/* Admin Routes */}
                      <Route path="admin" element={<RoleBasedRoute><AdminDashboard /></RoleBasedRoute>} />
                      <Route path="admin/dashboard" element={<RoleBasedRoute><AdminDashboard /></RoleBasedRoute>} />
                      <Route path="admin/students" element={<RoleBasedRoute><AdminStudents /></RoleBasedRoute>} />
                      <Route path="admin/faculty" element={<RoleBasedRoute><AdminFaculty /></RoleBasedRoute>} />
                      <Route path="admin/courses" element={<RoleBasedRoute><AdminCourses /></RoleBasedRoute>} />
                      <Route path="admin/departments" element={<RoleBasedRoute><AdminDepartments /></RoleBasedRoute>} />
                      <Route path="admin/reports" element={<RoleBasedRoute><AdminReports /></RoleBasedRoute>} />
                      <Route path="admin/settings" element={<RoleBasedRoute><AdminSettings /></RoleBasedRoute>} />
                      
                      {/* Common Routes */}
                      <Route path="dashboard" element={<Navigate to="/student/dashboard" replace />} />
                      <Route path="messages" element={<Messages />} />
                      <Route path="notifications" element={<Notifications />} />
                      <Route path="calendar" element={<Calendar />} />
                      
                      {/* 404 */}
                      <Route path="*" element={<NotFound />} />
                    </Route>
                    
                    {/* Catch all */}
                    <Route path="*" element={<Navigate to="/login" replace />} />
                  </Routes>
                  
                  {/* Toast Notifications */}
                  <Toaster
                    position="top-right"
                    toastOptions={{
                      duration: 4000,
                      style: {
                        background: '#363636',
                        color: '#fff',
                        borderRadius: '8px',
                      },
                      success: {
                        duration: 3000,
                        iconTheme: {
                          primary: '#4caf50',
                          secondary: '#fff',
                        },
                      },
                      error: {
                        duration: 5000,
                        iconTheme: {
                          primary: '#f44336',
                          secondary: '#fff',
                        },
                      },
                      loading: {
                        iconTheme: {
                          primary: '#1976d2',
                          secondary: '#fff',
                        },
                      },
                    }}
                  />
                </div>
              </Router>
            </ThemeProvider>
          </PersistGate>
        </Provider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;
