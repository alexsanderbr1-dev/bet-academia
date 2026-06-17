import { useEffect, useState } from 'react';
import Header from '../../components/Header.jsx';
import EventCard from '../../components/EventCard.jsx';
import api from '../../services/api.js';

export default function AdminEventos() {
  const [eventos, setEventos] = useState([]);
  const [form, setForm] = useState({
    timeA: '',
    timeB: '',
    esporte: 'Futebol',
    data: '',
    oddA: 2,
    oddB: 2
  });

  async function carregarEventos() {
    const resposta = await api.get('/eventos');
    setEventos(resposta.data);
  }

  useEffect(() => {
    carregarEventos();
  }, []);

  async function cadastrarEvento(e) {
    e.preventDefault();

    await api.post('/eventos', {
      ...form,
      oddA: Number(form.oddA),
      oddB: Number(form.oddB),
      status: 'aberto',
      resultado: ''
    });

    setForm({ timeA: '', timeB: '', esporte: 'Futebol', data: '', oddA: 2, oddB: 2 });
    carregarEventos();
  }

  async function encerrarEvento(evento, resultado) {
    if (!resultado) {
      alert('Informe o resultado do evento.');
      return;
    }

    await api.patch(`/eventos/${evento.id}`, {
      status: 'encerrado',
      resultado
    });

    const apostas = await api.get(`/apostas?eventoId=${evento.id}`);

    for (const aposta of apostas.data) {
      const ganhou = aposta.palpite === resultado;
      const retorno = ganhou ? aposta.valor * (resultado === evento.timeA ? evento.oddA : evento.oddB) : 0;

      await api.patch(`/apostas/${aposta.id}`, {
        status: ganhou ? 'ganhou' : 'perdeu',
        retorno
      });

      if (ganhou) {
        const usuarioResp = await api.get(`/usuarios/${aposta.usuarioId}`);
        const usuario = usuarioResp.data;
        await api.patch(`/usuarios/${usuario.id}`, {
          saldo: Number(usuario.saldo) + Number(retorno)
        });

        await api.post('/movimentacoes', {
          usuarioId: usuario.id,
          tipo: 'premio',
          descricao: `Prêmio fictício da aposta no evento ${evento.timeA} x ${evento.timeB}`,
          valor: retorno,
          data: new Date().toISOString().slice(0, 10)
        });
      }
    }

    carregarEventos();
  }

  return (
    <>
      <Header />
      <main className="container">
        <h2>Cadastro e Gerenciamento de Eventos</h2>

        <form className="form-grid" onSubmit={cadastrarEvento}>
          <input placeholder="Time A" value={form.timeA} onChange={(e) => setForm({ ...form, timeA: e.target.value })} required />
          <input placeholder="Time B" value={form.timeB} onChange={(e) => setForm({ ...form, timeB: e.target.value })} required />
          <select value={form.esporte} onChange={(e) => setForm({ ...form, esporte: e.target.value })}>
            <option>Futebol</option>
            <option>Basquete</option>
            <option>Vôlei</option>
            <option>Tênis</option>
          </select>
          <input type="date" value={form.data} onChange={(e) => setForm({ ...form, data: e.target.value })} required />
          <input type="number" step="0.1" value={form.oddA} onChange={(e) => setForm({ ...form, oddA: e.target.value })} />
          <input type="number" step="0.1" value={form.oddB} onChange={(e) => setForm({ ...form, oddB: e.target.value })} />
          <button type="submit">Cadastrar evento</button>
        </form>

        <section className="grid">
          {eventos.map((evento) => (
            <AdminEventoItem key={evento.id} evento={evento} onEncerrar={encerrarEvento} />
          ))}
        </section>
      </main>
    </>
  );
}

function AdminEventoItem({ evento, onEncerrar }) {
  const [resultado, setResultado] = useState(evento.resultado || '');

  return (
    <EventCard evento={evento}>
      {evento.status === 'aberto' && (
        <div className="acoes">
          <select value={resultado} onChange={(e) => setResultado(e.target.value)}>
            <option value="">Selecionar resultado</option>
            <option value={evento.timeA}>{evento.timeA}</option>
            <option value={evento.timeB}>{evento.timeB}</option>
          </select>
          <button onClick={() => onEncerrar(evento, resultado)}>Encerrar apostas</button>
        </div>
      )}
    </EventCard>
  );
}
