import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/auth';
import AppLayout from './components/layout/AppLayout';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { DashboardPage } from './pages/DashboardPage';
import { AgentCreatePage } from './pages/AgentCreatePage';
import { AgentEditPage } from './pages/AgentEditPage';
import { AgentTestPage } from './pages/AgentTestPage';
import { CallLogsPage } from './pages/CallLogsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function RequireAuth({ children }: { children: React.ReactElement }) {
  const token = useAuthStore((s) => s.token);
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected — nested under AppLayout (uses <Outlet />) */}
        <Route
          path="/"
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="agents/new" element={<AgentCreatePage />} />
          <Route path="agents/:id/edit" element={<AgentEditPage />} />
          <Route path="agents/:id/test" element={<AgentTestPage />} />
          <Route path="agents" element={<Navigate to="/dashboard" replace />} />
          <Route path="calls" element={<CallLogsPage />} />
          <Route path="settings" element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
