import { useEffect, useState } from 'react';
import Header from '../../components/Header.jsx';
import Card from '../../components/Card.jsx';
import { useAuth } from '../../contexts/AuthContext.jsx';
import api from '../../services/api.js';

export default function UserDashboard() {
  const { usuario, atualizarUsuario } = useAuth();
  const [apostas, setApostas] = useState([]);

  useEffect(() => {
    async function carregar() {
      const usuarioAtualizado = await api.get(`/usuarios/${usuario.id}`);
      atualizarUsuario(usuarioAtualizado.data);

      const resp = await api.get(`/apostas?usuarioId=${usuario.id}`);
      setApostas(resp.data);
    }

    carregar();
  }, []);

  const ganhas = apostas.filter(a => a.status === 'ganhou').length;
  const pendentes = apostas.filter(a => a.status === 'pendente').length;

  return (
    <>
      <Header />
      <main className="container">
        <h2>Dashboard do Usuário</h2>
        <section className="grid">
          <Card titulo="Saldo fictício" valor={`R$ ${Number(usuario.saldo).toFixed(2)}`} />
          <Card titulo="Bônus fictício" valor={`R$ ${Number(usuario.bonus || 0).toFixed(2)}`} />
          <Card titulo="Apostas realizadas" valor={apostas.length} />
          <Card titulo="Apostas ganhas" valor={ganhas} />
          <Card titulo="Apostas pendentes" valor={pendentes} />
        </section>
      </main>
    </>
  );
}
