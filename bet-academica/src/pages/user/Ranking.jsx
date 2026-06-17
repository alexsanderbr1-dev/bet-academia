import { useEffect, useState } from 'react';
import Header from '../../components/Header.jsx';
import api from '../../services/api.js';

export default function Ranking() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    async function carregar() {
      const resp = await api.get('/usuarios?perfil=usuario');
      const ordenados = resp.data.sort((a, b) => Number(b.saldo) - Number(a.saldo));
      setUsuarios(ordenados);
    }

    carregar();
  }, []);

  return (
    <>
      <Header />
      <main className="container">
        <h2>Ranking Fictício dos Jogadores</h2>
        <p>Funcionalidade extra: ranking baseado no saldo fictício dos usuários.</p>

        <div className="ranking">
          {usuarios.map((u, index) => (
            <div className="ranking-item" key={u.id}>
              <span>{index + 1}º</span>
              <strong>{u.nome}</strong>
              <p>Saldo: R$ {Number(u.saldo).toFixed(2)}</p>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
