# Bet Acadêmica

## Integrantes

- Alexsander Wendell Amaro Santiago
- Nome do segundo integrante

## Descrição geral

A Bet Acadêmica é uma aplicação web desenvolvida em React que simula uma plataforma acadêmica de apostas esportivas fictícias. O sistema possui dois perfis principais: administrador e usuário jogador.

O administrador pode cadastrar eventos esportivos, visualizar o resumo da plataforma, encerrar apostas e informar o resultado dos eventos. O usuário pode visualizar eventos disponíveis, realizar apostas fictícias, acompanhar seu saldo simulado, consultar histórico de apostas e visualizar o ranking.

Todos os valores, saldos, prêmios, bônus e movimentações são fictícios e utilizados apenas para fins acadêmicos.

## Funcionalidade extra escolhida

A funcionalidade extra implementada foi o **Ranking Fictício dos Jogadores**.

O ranking possui tela própria em `/usuario/ranking`, consome os dados dos usuários cadastrados no JSON Server e ordena os jogadores pelo maior saldo fictício. A funcionalidade está diretamente relacionada ao sistema de apostas simuladas.

Também foi criado um registro de movimentações fictícias no JSON Server para apostas e prêmios.

## Regras de negócio

- O login é simulado usando e-mail e senha armazenados no `db.json`.
- O usuário administrador não pode acessar as telas de jogador.
- O usuário jogador não pode acessar as telas administrativas.
- Apenas o administrador pode cadastrar eventos e encerrar apostas.
- Apenas eventos com status `aberto` aparecem para apostas.
- O usuário só pode apostar se possuir saldo fictício suficiente.
- Ao apostar, o valor é descontado do saldo fictício.
- Quando o administrador encerra um evento, ele informa o resultado.
- As apostas do evento são atualizadas para `ganhou` ou `perdeu`.
- Apostas vencedoras geram retorno fictício conforme a odd do evento.
- O retorno fictício é somado ao saldo do usuário vencedor.
- Nenhuma operação envolve dinheiro real.

## Tecnologias utilizadas

- React
- Vite
- React Router DOM
- React Hooks
- Context API
- JSON Server
- Axios
- CSS
- GitHub

## Como executar o projeto React

Instale as dependências:

```bash
npm install
```

Execute o React:

```bash
npm run dev
```

Acesse no navegador:

```bash
http://localhost:5173
```

## Como executar o JSON Server

Em outro terminal, execute:

```bash
npm run server
```

A API ficará disponível em:

```bash
http://localhost:3001
```

## Usuários de teste

### Administrador

- E-mail: `admin@bet.com`
- Senha: `123`

### Usuário comum

- E-mail: `joao@bet.com`
- Senha: `123`

### Outro usuário comum

- E-mail: `maria@bet.com`
- Senha: `123`

## Principais rotas do sistema

- `/` - Login
- `/admin` - Dashboard do administrador
- `/admin/eventos` - Cadastro e gerenciamento de eventos
- `/usuario` - Dashboard do usuário
- `/usuario/eventos` - Eventos disponíveis e tela de apostas
- `/usuario/historico` - Histórico de apostas
- `/usuario/ranking` - Ranking fictício dos jogadores
- `/regulamento` - Regulamento da plataforma

## Divisão de tarefas entre os integrantes

### Alexsander Wendell Amaro Santiago

- Criação da estrutura inicial do projeto
- Configuração das rotas com React Router DOM
- Criação do Context API de autenticação
- Tela de login
- Dashboard do usuário
- Tela de eventos disponíveis
- Implementação das apostas fictícias
- Histórico de apostas

### Segundo integrante

- Dashboard do administrador
- Cadastro e gerenciamento de eventos
- Encerramento de apostas
- Atualização de resultados
- Ranking fictício
- Estilização responsiva
- Revisão do README

## Prints ou descrição das principais telas

### Login

Tela inicial onde o usuário informa e-mail e senha. Após o login, o sistema redireciona conforme o perfil.

### Dashboard do administrador

Exibe quantidade de eventos, apostas, eventos abertos e eventos encerrados.

### Cadastro de eventos

Tela onde o administrador cadastra eventos e encerra apostas informando o resultado.

### Dashboard do usuário

Exibe saldo fictício, bônus, quantidade de apostas, apostas ganhas e pendentes.

### Eventos disponíveis

Lista eventos abertos, permite filtro por esporte e realização de apostas fictícias.

### Histórico de apostas

Exibe as apostas realizadas pelo usuário, incluindo palpite, valor, status e retorno.

### Ranking

Lista os jogadores em ordem decrescente de saldo fictício.

## Dificuldades encontradas

- Organizar a comunicação entre páginas usando Context API.
- Atualizar o saldo do usuário após a aposta.
- Atualizar o status das apostas após o administrador informar o resultado.
- Proteger rotas diferentes para administrador e usuário comum.
- Manter o JSON Server sincronizado com as ações da interface.

## Melhorias futuras

- Criar tela de extrato detalhado de movimentações.
- Adicionar favoritos de eventos.
- Melhorar o painel estatístico do administrador.
- Adicionar mais esportes e categorias.
- Criar validações mais completas nos formulários.
- Implementar paginação nas listagens.
