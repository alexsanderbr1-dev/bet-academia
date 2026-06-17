import { useEffect, useState } from 'react';
import Header from '../../components/Header.jsx';
import { useAuth } from '../../contexts/AuthContext.jsx';
import api from '../../services/api.js';

export default function Historico() {
  const { usuario } = useAuth();
  const [apostas, setApostas] = useState([]);
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    async function carregar() {
      const [apostasResp, eventosResp] = await Promise.all([
        api.get(`/apostas?usuarioId=${usuario.id}`),
        api.get('/eventos')
      ]);

      setApostas(apostasResp.data);
      setEventos(eventosResp.data);
    }

    carregar();
  }, []);

  function buscarEvento(id) {
    return eventos.find(e => e.id === id);
  }

  return (
    <>
      <Header />
      <main className="container">
        <h2>Histórico de Apostas</h2>

        <div className="tabela-responsiva">
          <table>
            <thead>
              <tr>
                <th>Evento</th>
                <th>Palpite</th>
                <th>Valor</th>
                <th>Status</th>
                <th>Retorno</th>
              </tr>
            </thead>
            <tbody>
              {apostas.map(aposta => {
                const evento = buscarEvento(aposta.eventoId);
                return (
                  <tr key={aposta.id}>
                    <td>{evento ? `${evento.timeA} x ${evento.timeB}` : 'Evento removido'}</td>
                    <td>{aposta.palpite}</td>
                    <td>R$ {Number(aposta.valor).toFixed(2)}</td>
                    <td>{aposta.status}</td>
                    <td>R$ {Number(aposta.retorno).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </>
  );
}
