import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/Login.jsx';
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import AdminEventos from '../pages/admin/AdminEventos.jsx';
import UserDashboard from '../pages/user/UserDashboard.jsx';
import EventosDisponiveis from '../pages/user/EventosDisponiveis.jsx';
import Historico from '../pages/user/Historico.jsx';
import Ranking from '../pages/user/Ranking.jsx';
import Regulamento from '../pages/Regulamento.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route
        path="/admin"
        element={
          <ProtectedRoute perfil="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/eventos"
        element={
          <ProtectedRoute perfil="admin">
            <AdminEventos />
          </ProtectedRoute>
        }
      />

      <Route
        path="/usuario"
        element={
          <ProtectedRoute perfil="usuario">
            <UserDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/usuario/eventos"
        element={
          <ProtectedRoute perfil="usuario">
            <EventosDisponiveis />
          </ProtectedRoute>
        }
      />

      <Route
        path="/usuario/historico"
        element={
          <ProtectedRoute perfil="usuario">
            <Historico />
          </ProtectedRoute>
        }
      />

      <Route
        path="/usuario/ranking"
        element={
          <ProtectedRoute perfil="usuario">
            <Ranking />
          </ProtectedRoute>
        }
      />

      <Route path="/regulamento" element={<Regulamento />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
