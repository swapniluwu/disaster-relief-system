import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import DisasterManagement from './pages/DisasterManagement';
import Distribution from './pages/Distribution';
import Inventory from './pages/Inventory';
import Login from './pages/Login';
import Register from './pages/Register';
import VictimForm from './pages/VictimForm';
import { useAuth } from './context/AuthContext';

const AppShell = ({ children }) => (
  <div className="min-h-screen bg-gradient-to-b from-brand-50 via-slate-50 to-slate-100">
    <Navbar />
    <div className="mx-auto grid max-w-7xl gap-4 p-4 md:grid-cols-[16rem_1fr]">
      <Sidebar />
      <main>{children}</main>
    </div>
  </div>
);

const App = () => {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" replace />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" replace />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppShell>
              <Dashboard />
            </AppShell>
          </ProtectedRoute>
        }
      />

      <Route
        path="/victim-request"
        element={
          <ProtectedRoute roles={['citizen']}>
            <AppShell>
              <VictimForm />
            </AppShell>
          </ProtectedRoute>
        }
      />

      <Route
        path="/inventory"
        element={
          <ProtectedRoute roles={['admin', 'ngo']}>
            <AppShell>
              <Inventory />
            </AppShell>
          </ProtectedRoute>
        }
      />

      <Route
        path="/distribution"
        element={
          <ProtectedRoute roles={['admin', 'volunteer']}>
            <AppShell>
              <Distribution />
            </AppShell>
          </ProtectedRoute>
        }
      />

      <Route
        path="/disasters"
        element={
          <ProtectedRoute roles={['admin']}>
            <AppShell>
              <DisasterManagement />
            </AppShell>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} replace />} />
    </Routes>
  );
};

export default App;
