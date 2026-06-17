export default function EventCard({ evento, children }) {
  return (
    <div className="card evento-card">
      <h3>{evento.timeA} x {evento.timeB}</h3>
      <p><strong>Esporte:</strong> {evento.esporte}</p>
      <p><strong>Data:</strong> {evento.data}</p>
      <p><strong>Status:</strong> {evento.status}</p>
      <p><strong>Odds:</strong> {evento.timeA} ({evento.oddA}) | {evento.timeB} ({evento.oddB})</p>
      {evento.resultado && <p><strong>Resultado:</strong> {evento.resultado}</p>}
      {children}
    </div>
  );
}
