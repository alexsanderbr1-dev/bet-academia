import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export default function Login() {
  const [email, setEmail] = useState('admin@bet.com');
  const [senha, setSenha] = useState('123');
  const [erro, setErro] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  async function entrar(e) {
    e.preventDefault();
    setErro('');

    try {
      const usuario = await login(email, senha);
      navigate(usuario.perfil === 'admin' ? '/admin' : '/usuario');
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={entrar}>
        <h1>Bet Acadêmica</h1>
        <p>Plataforma acadêmica de apostas esportivas fictícias.</p>

        {erro && <div className="alerta">{erro}</div>}

        <label>E-mail</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />

        <label>Senha</label>
        <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />

        <button type="submit">Entrar</button>

        <div className="usuarios-teste">
          <p><strong>Admin:</strong> admin@bet.com / 123</p>
          <p><strong>Usuário:</strong> joao@bet.com / 123</p>
        </div>

        <Link to="/regulamento">Ver regulamento</Link>
      </form>
    </main>
  );
}
