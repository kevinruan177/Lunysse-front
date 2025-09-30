# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Sobre o Projeto

O Lunysse é uma plataforma web desenvolvida para facilitar o agendamento e gestão de consultas psicológicas. O sistema oferece interfaces diferenciadas para psicólogos e pacientes, focando na experiência do usuário, eficiência operacional e modernidade.

Objetivos

Simplificar o processo de agendamento de consultas para pacientes

Facilitar a gestão de pacientes e sessões para psicólogos

Fornecer relatórios e analytics para acompanhamento clínico

Manter histórico completo de sessões

Garantir uma interface moderna, intuitiva e responsiva

Funcionalidades
Para Psicólogos

Dashboard Personalizado: Visão geral com KPIs e próximos agendamentos

Gestão de Pacientes: Lista completa com informações detalhadas

Detalhes do Paciente: Histórico de sessões, anotações e relatórios

Gestão de Sessões: Edição de status, anotações e relatórios clínicos

Chat com IA: Assistente especializada em psicologia clínica

Relatórios e Analytics: Gráficos de frequência, status e alertas de risco

Agenda Individual: Controle de disponibilidade por psicólogo

Para Pacientes

Dashboard Simples: Próximos agendamentos e informações relevantes

Agendamento Flexível: Escolha de psicólogo, data e horário

Seleção de Especialista: Lista de psicólogos com especialidades

Verificação de Disponibilidade: Horários livres em tempo real

Sistema de Autenticação

Login seguro com validação de dados

Diferenciação automática de perfis (psicólogo/paciente)

Registro de novos usuários com validação

Duas interfaces de login: padrão e moderna (glassmorphism)

Proteção de rotas baseada no perfil do usuário

Contexto global de autenticação

Tecnologias
Frontend

React 19.1.1

Vite 7.1.0

React Router DOM 7.8.0

Tailwind CSS 4.1.11

Framer Motion 12.23.12

Lucide React 0.539.0

Recharts 3.1.2 / Chart.js 4.5.0

React Hot Toast 2.5.2

@huggingface/inference 4.6.1

Persistência

LocalStorage

Mock API

Design

Glassmorphism e efeitos modernos

Design System consistente

Mobile-first e responsivo

Instalação
Pré-requisitos

Node.js 18+

npm ou yarn

Passos
git clone https://github.com/seu-usuario/lunysse.git
cd lunysse
npm install
# ou
yarn install
cp .env.example .env
# Edite o arquivo .env e adicione seu token do Hugging Face
npm run dev
# ou
yarn dev


Acesse no navegador: http://localhost:5173

Uso
Contas de Teste

Psicólogos

Dr. João Silva: psicologo@test.com
 / 123456 - Psicologia Clínica

Dra. Ana Costa: ana@test.com
 / 123456 - Terapia Cognitivo-Comportamental

Dr. Carlos Mendes: carlos@test.com
 / 123456 - Psicologia Infantil

Dra. Lucia Ferreira: lucia@test.com
 / 123456 - Terapia Familiar

Paciente

Maria Santos: paciente@test.com
 / 123456

Fluxo de Uso

Login: Acesse com uma das contas de teste

Dashboard: Visualize informações relevantes ao seu perfil

Navegação: Use a sidebar para acessar diferentes seções

Agendamento (Pacientes): Escolha psicólogo, data e horário

Gestão (Psicólogos): Gerencie pacientes e sessões

Estrutura do Projeto
src/
├── components/          # Componentes reutilizáveis
├── context/             # Contextos React
├── pages/               # Páginas da aplicação
├── routes/              # Configuração de rotas
├── services/            # Serviços e APIs
├── App.jsx              # Componente principal
├── index.css            # Estilos globais
└── main.jsx             # Entry point

API Mock

Funcionalidades simuladas:

Autenticação: login, register

Usuários: listar psicólogos, criar e atualizar

Pacientes: listar e detalhes

Agendamentos: criar, atualizar, listar, cancelar

Sessões: detalhes, status, notas e relatórios

Relatórios: KPIs e histórico de sessões

Chat com IA

Assistente especializada em psicologia clínica

Respostas formatadas em markdown

Histórico de conversa mantido

Tratamento de erros com feedback claro

Modelo: Novita / GLM-4.5

Parâmetros: max_tokens: 1500, temperature: 0.7

Design System

Paleta de cores

:root {
  --dark: #010440;
  --medium: #024873;
  --light: #2493BF;
  --accent: #26B0BF;
  --background: #F2EFE9;
}


Tipografia: Inter (títulos), Nunito (textos), Roboto Mono (códigos)

Componentes base: Buttons, Cards, Modals, Inputs com hover e loading

Rotas
Públicas

/ - Página inicial

/about - Sobre o projeto

/login - Login padrão

/lunysse - Login moderno

/register - Cadastro

Protegidas

/dashboard - Dashboard principal

/agendamento - Agendamento (pacientes)

/pacientes - Lista de pacientes (psicólogos)

/pacientes/:id - Detalhes do paciente

/sessao/:sessionId - Detalhes da sessão

/chat-ia - Chat com IA (psicólogos)

/relatorios - Relatórios (psicólogos)

Scripts Disponíveis
npm run dev       # Desenvolvimento
npm run build     # Build produção
npm run preview   # Preview da build
npm run lint      # Lint do código

Contribuição

Fork o projeto

Crie uma branch: git checkout -b feature/NovaFuncionalidade

Commit suas alterações: git commit -m 'Adiciona nova funcionalidade'

Push para a branch

Abra um Pull Request

Padrões de Código

ESLint / Prettier

PascalCase para componentes

camelCase para funções

Licença

MIT License. Consulte o arquivo LICENSE para detalhes.

Equipe

Desenvolvedor Principal: Kevin

Design: Kevin

Consultoria Psicológica: Kevin

Documentação Adicional

CHANGELOG.md - Histórico de versões

docs/ARCHITECTURE.md - Arquitetura do sistema

docs/DATABASE.md - Modelo de dados

docs/API.md - Documentação da API

docs/DEPLOYMENT.md - Guia de deploy