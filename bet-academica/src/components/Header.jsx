import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function Header() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  function sair() {
    logout();
    navigate('/');
  }

  return (
    <header className="header">
      <h1>Bet Acadêmica</h1>
      {usuario && (
        <nav>
          {usuario.perfil === 'admin' ? (
            <>
              <Link to="/admin">Dashboard</Link>
              <Link to="/admin/eventos">Eventos</Link>
            </>
          ) : (
            <>
              <Link to="/usuario">Dashboard</Link>
              <Link to="/usuario/eventos">Apostar</Link>
              <Link to="/usuario/historico">Histórico</Link>
              <Link to="/usuario/ranking">Ranking</Link>
            </>
          )}
          <Link to="/regulamento">Regulamento</Link>
          <button onClick={sair}>Sair</button>
        </nav>
      )}
    </header>
  );
}
