# Sistema Web de Aluguel de Automóveis

O cliente pede o aluguel de um carro e um agente (empresa ou banco) aprova ou reprova. Trabalho acadêmico.

## Funcionalidades

- Cadastro e login de clientes e agentes
- Cadastro de automóveis
- Pedidos de aluguel: criar, consultar e cancelar
- Avaliação financeira com justificativa
- Contrato de crédito, só por bancos (apenas na API)

Status do pedido: Em análise, Aprovado, Reprovado, Cancelado e Contrato em execução.

## Tecnologias

Node.js, Express, MongoDB (Mongoose) e HTML, CSS e JavaScript puros, organizados em MVC.

## Como rodar

Precisa do Node.js 20.19 ou mais novo e de um MongoDB.

1. Copie `api/.env.example` para `api/.env` e preencha o endereço do banco (`MONGODB_URI`) e um texto aleatório (`JWT_SECRET`).
2. Na pasta `api`, rode `npm install` e depois `npm run dev`.
3. Abra http://localhost:3000.

O banco começa vazio: cadastre um agente, um carro e um cliente pela própria tela.
