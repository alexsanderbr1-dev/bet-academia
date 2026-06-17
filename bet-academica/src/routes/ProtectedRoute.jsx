import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function ProtectedRoute({ children, perfil }) {
  const { usuario, carregando } = useAuth();

  if (carregando) {
    return <p className="container">Carregando...</p>;
  }

  if (!usuario) {
    return <Navigate to="/" replace />;
  }

  if (perfil && usuario.perfil !== perfil) {
    return <Navigate to={usuario.perfil === 'admin' ? '/admin' : '/usuario'} replace />;
  }

  return children;
}
