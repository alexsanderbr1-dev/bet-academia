export default function Card({ titulo, valor, texto }) {
  return (
    <div className="card">
      <h3>{titulo}</h3>
      {valor !== undefined && <strong>{valor}</strong>}
      {texto && <p>{texto}</p>}
    </div>
  );
}
