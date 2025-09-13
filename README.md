# fullstack-react-native-app

Este é um projeto fullstack simples de **Lista de Tarefas** (To-Do List), composto por um backend em Node.js (Express) e um frontend mobile em React Native.

## Tema

O objetivo do projeto é permitir que usuários criem, visualizem, atualizem e removam tarefas. O app mobile se comunica com a API para gerenciar as tarefas em tempo real.

## Estrutura do Projeto

```
fullstack-react-native-app/
│
├── backend/                   # Código do servidor Node.js (API REST)
│   ├── src/
│   │   ├── controllers/       # Funções que processam as requisições (ex: taskController.js)
│   │   ├── models/            # Modelos de dados (ex: task.js)
│   │   ├── routes/            # Definição das rotas da API (ex: taskRoutes.js)
│   │   ├── middlewares/       # Middlewares (ex: tratamento de erros, CORS)
│   │   ├── config/            # Configurações (ex: conexão com banco de dados)
│   │   └── index.js           # Ponto de entrada do servidor Express
│   ├── package.json
│   └── README.md
│
└── frontend/                  # Aplicativo mobile React Native
    ├── src/
    │   ├── components/        # Componentes reutilizáveis (ex: TaskItem.js, Button.js)
    │   ├── screens/           # Telas principais do app (ex: TaskListScreen.js, TaskFormScreen.js)
    │   ├── services/          # Serviços para comunicação com a API (ex: api.js)
    │   ├── navigation/        # Configuração de navegação entre telas (ex: AppNavigator.js)
    │   ├── theme/             # Definição de cores, fontes e estilos globais (ex: colors.js, styles.js)
    │   └── App.js             # Ponto de entrada do app
    ├── package.json
    └── README.md
```

## Backend (Node.js)

- **controllers/**: Funções que recebem as requisições e interagem com os modelos (ex: criar, listar, atualizar, deletar tarefas).
- **models/**: Definição dos modelos de dados, como a estrutura da tarefa (ex: título, descrição, status).
- **routes/**: Arquivos que definem as rotas da API (ex: `/tasks`, `/tasks/:id`).
- **middlewares/**: Funções intermediárias para tratamento de erros, autenticação, CORS, etc.
- **config/**: Configurações gerais, como conexão com banco de dados.
- **index.js**: Inicializa o servidor Express e importa as rotas.

## Frontend (React Native)

- **components/**: Componentes reutilizáveis, como cards de tarefa, botões, campos de texto.
- **screens/**: Telas principais do app, como a lista de tarefas e o formulário para adicionar/editar tarefas.
- **services/**: Funções para consumir a API do backend (GET, POST, PUT, DELETE).
- **navigation/**: Configuração da navegação entre as telas do app.
- **theme/**: Arquivos de tema, como paleta de cores e estilos globais.
- **App.js**: Arquivo principal que inicializa o app e a navegação.

### Estrutura detalhada do frontend

- **components/**: 
  - Componentes reutilizáveis para interface, como:
    - `TaskItem.js`: Exibe informações de uma tarefa individual.
    - `Button.js`: Botão customizado para ações no app.
    - Outros componentes de UI conforme necessário.
- **screens/**:
  - Telas principais do aplicativo:
    - `TaskListScreen.js`: Lista todas as tarefas e permite ações como marcar como concluída ou excluir.
    - `TaskFormScreen.js`: Tela para adicionar ou editar tarefas.
- **services/**:
  - Funções para comunicação com a API REST do backend:
    - `api.js`: Implementa métodos para GET, POST, PUT e DELETE das tarefas.
- **navigation/**:
  - Configuração da navegação entre telas usando React Navigation:
    - `AppNavigator.js`: Define as rotas e navegação entre as telas principais.
- **theme/**:
  - Definição de estilos globais:
    - `colors.js`: Paleta de cores do app.
    - `styles.js`: Estilos globais reutilizáveis.
- **App.js**:
  - Ponto de entrada do app, inicializa navegação e contexto global se necessário.

## Como rodar

1. Instale as dependências em cada pasta (`backend/` e `frontend/`).
2. Inicie o backend:  
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Inicie o frontend:  
   ```bash
   cd frontend
   npm install
   npx react-native run-android # ou run-ios
   ```

## Observações

- O frontend se comunica com o backend via HTTP.
- Ideal para estudos de integração entre Node.js e React Native.