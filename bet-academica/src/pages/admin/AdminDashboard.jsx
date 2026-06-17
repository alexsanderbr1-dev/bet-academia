import { useEffect, useState } from 'react';
import Header from '../../components/Header.jsx';
import Card from '../../components/Card.jsx';
import api from '../../services/api.js';

export default function AdminDashboard() {
  const [resumo, setResumo] = useState({ eventos: 0, apostas: 0, abertas: 0, encerradas: 0 });

  useEffect(() => {
    async function carregar() {
      const [eventos, apostas] = await Promise.all([
        api.get('/eventos'),
        api.get('/apostas')
      ]);

      setResumo({
        eventos: eventos.data.length,
        apostas: apostas.data.length,
        abertas: eventos.data.filter(e => e.status === 'aberto').length,
        encerradas: eventos.data.filter(e => e.status === 'encerrado').length
      });
    }

    carregar();
  }, []);

  return (
    <>
      <Header />
      <main className="container">
        <h2>Dashboard do Administrador</h2>
        <section className="grid">
          <Card titulo="Eventos cadastrados" valor={resumo.eventos} />
          <Card titulo="Apostas realizadas" valor={resumo.apostas} />
          <Card titulo="Eventos abertos" valor={resumo.abertas} />
          <Card titulo="Eventos encerrados" valor={resumo.encerradas} />
        </section>
      </main>
    </>
  );
}
