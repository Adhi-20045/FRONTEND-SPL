import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { AuthProvider } from './contexts/AuthContext';
import { LeagueProvider } from './contexts/LeagueContext';

// Components
import ProtectedRoute from './components/common/ProtectedRoute';
import Header from './components/common/Header';
import Footer from './components/common/Footer';

// Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import DashboardPage from './pages/dashboard/DashboardPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import TeamManagerDashboard from './pages/team-manager/TeamManagerDashboard';
import PlayerDashboard from './pages/player/PlayerDashboard';
import FanDashboard from './pages/fan/FanDashboard';
import LeaguesPage from './pages/public/LeaguesPage';
import TeamsPage from './pages/public/TeamsPage';
import MatchesPage from './pages/public/MatchesPage';
import StandingsPage from './pages/public/StandingsPage';

// Theme configuration
const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
      light: '#ff5983',
      dark: '#9a0036',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
        },
      },
    },
  },
});

// React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AuthProvider>
          <LeagueProvider>
            <Router
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true
          }}
        >
              <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                <Header />
                <main style={{ flex: 1 }}>
                  <Routes>
                    {/* Public Routes */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/leagues" element={<LeaguesPage />} />
                    <Route path="/teams" element={<TeamsPage />} />
                    <Route path="/matches" element={<MatchesPage />} />
                    <Route path="/standings" element={<StandingsPage />} />
                    
                    {/* Protected Dashboard Routes */}
                    <Route path="/dashboard" element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    } />
                    
                    {/* Role-based Routes */}
                    <Route path="/admin/*" element={
                      <ProtectedRoute requiredRole="ADMIN">
                        <AdminDashboard />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/team-manager/*" element={
                      <ProtectedRoute requiredRole="TEAM_MANAGER">
                        <TeamManagerDashboard />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/player/*" element={
                      <ProtectedRoute requiredRole="PLAYER">
                        <PlayerDashboard />
                      </ProtectedRoute>
                    } />
                    
                    <Route path="/fan/*" element={
                      <ProtectedRoute requiredRole="FAN">
                        <FanDashboard />
                      </ProtectedRoute>
                    } />
                    
                    {/* Default Route */}
                    <Route path="/" element={<Navigate to="/leagues" replace />} />
                    <Route path="*" element={<Navigate to="/leagues" replace />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            </Router>
          </LeagueProvider>
        </AuthProvider>
        <Toaster position="top-right" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
