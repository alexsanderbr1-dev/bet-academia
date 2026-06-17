import { useEffect, useState } from 'react';
import Header from '../../components/Header.jsx';
import EventCard from '../../components/EventCard.jsx';
import { useAuth } from '../../contexts/AuthContext.jsx';
import api from '../../services/api.js';

export default function EventosDisponiveis() {
  const { usuario, atualizarUsuario } = useAuth();
  const [eventos, setEventos] = useState([]);
  const [filtro, setFiltro] = useState('Todos');

  async function carregarEventos() {
    const resposta = await api.get('/eventos?status=aberto');
    setEventos(resposta.data);
  }

  useEffect(() => {
    carregarEventos();
  }, []);

  async function apostar(evento, palpite, valor) {
    const valorNumero = Number(valor);

    if (!valorNumero || valorNumero <= 0) {
      alert('Informe um valor válido.');
      return;
    }

    if (valorNumero > usuario.saldo) {
      alert('Saldo fictício insuficiente.');
      return;
    }

    await api.post('/apostas', {
      usuarioId: usuario.id,
      eventoId: evento.id,
      palpite,
      valor: valorNumero,
      status: 'pendente',
      retorno: 0,
      data: new Date().toISOString().slice(0, 10)
    });

    const novoSaldo = Number(usuario.saldo) - valorNumero;
    const usuarioAtualizado = { ...usuario, saldo: novoSaldo };

    await api.patch(`/usuarios/${usuario.id}`, { saldo: novoSaldo });
    await api.post('/movimentacoes', {
      usuarioId: usuario.id,
      tipo: 'aposta',
      descricao: `Aposta fictícia em ${palpite} no evento ${evento.timeA} x ${evento.timeB}`,
      valor: -valorNumero,
      data: new Date().toISOString().slice(0, 10)
    });

    atualizarUsuario(usuarioAtualizado);
    alert('Aposta fictícia registrada com sucesso.');
  }

  const esportes = ['Todos', ...new Set(eventos.map(e => e.esporte))];
  const eventosFiltrados = filtro === 'Todos' ? eventos : eventos.filter(e => e.esporte === filtro);

  return (
    <>
      <Header />
      <main className="container">
        <h2>Eventos Disponíveis</h2>
        <p>Saldo atual: <strong>R$ {Number(usuario.saldo).toFixed(2)}</strong></p>

        <label>Filtrar por esporte</label>
        <select className="filtro" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          {esportes.map(e => <option key={e}>{e}</option>)}
        </select>

        <section className="grid">
          {eventosFiltrados.map(evento => (
            <ApostaEvento key={evento.id} evento={evento} onApostar={apostar} />
          ))}
        </section>
      </main>
    </>
  );
}

function ApostaEvento({ evento, onApostar }) {
  const [palpite, setPalpite] = useState(evento.timeA);
  const [valor, setValor] = useState(50);

  return (
    <EventCard evento={evento}>
      <div className="acoes">
        <select value={palpite} onChange={(e) => setPalpite(e.target.value)}>
          <option value={evento.timeA}>{evento.timeA}</option>
          <option value={evento.timeB}>{evento.timeB}</option>
        </select>
        <input type="number" min="1" value={valor} onChange={(e) => setValor(e.target.value)} />
        <button onClick={() => onApostar(evento, palpite, valor)}>Apostar</button>
      </div>
    </EventCard>
  );
}
