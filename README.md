# Series Journal – Fase 2

Projeto da disciplina **Desenvolvimento de Sistemas Frontend**.

Nesta fase o frontend consome uma **API REST** real, utiliza **React Router** para rotas, **Material UI** para UI e **Axios** para requisições. Inclui **testes** com **Vitest** e **Testing Library**.

## Requisitos atendidos
- Rotas com **React Router**
- UI com **Material UI**
- Consumo da **API serieJournal-api** via **Axios**
- CRUD dinâmico (listar, buscar, criar, editar, excluir)
- Teste de componente (Vitest + RTL)

## Como executar

### 1) Subir a API (repositório da disciplina)
```bash
git clone https://github.com/adsPucrsOnline/DesenvolvimentoFrontend.git
cd DesenvolvimentoFrontend/serieJournal-api
npm install
npm start
# API em http://localhost:5000
```

### 2) Rodar o frontend
```bash
cd serie-journal-fase-2
npm install
npm run dev
# Abra o endereço indicado (geralmente http://localhost:5173)
```

## Testes
```bash
npm run test            # modo watch
npm run test:run        # execução única
```
