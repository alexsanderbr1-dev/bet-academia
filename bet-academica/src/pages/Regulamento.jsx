import { Link } from 'react-router-dom';

export default function Regulamento() {
  return (
    <main className="container">
      <h1>Regulamento da Bet Acadêmica</h1>
      <p>
        A Bet Acadêmica é uma aplicação fictícia criada exclusivamente para fins acadêmicos.
        Não existe dinheiro real, saque, depósito, PIX, cartão ou integração com casas de apostas.
      </p>
      <ul>
        <li>Usuários comuns podem visualizar eventos e fazer apostas fictícias.</li>
        <li>Administradores podem cadastrar eventos, encerrar apostas e informar resultados.</li>
        <li>O saldo é apenas simulado.</li>
        <li>O ranking é fictício e serve apenas como funcionalidade extra.</li>
        <li>Após o resultado, as apostas são marcadas como ganhou ou perdeu.</li>
      </ul>
      <Link className="botao-link" to="/">Voltar</Link>
    </main>
  );
}
