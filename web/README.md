# StageFlow — Cliente PWA (`web/`)

Aplicação **Progressive Web App (PWA)** construída com **React 19, TypeScript, Vite, React Router, TanStack Query e `vite-plugin-pwa`**.

## Recursos Configurados
- **Manifest & Service Worker**: Configurados em `vite.config.ts` com cache *NetworkFirst* para `/api/v1/*` e suporte offline para assets estáticos.
- **iOS Standalone**: Configurado em `index.html` com `apple-mobile-web-app-capable="yes"` e `safe-area-inset` em `src/styles/theme.css`.
- **Módulos MVP**: Início (`/`), Agenda (`/agenda`), Talentos (`/talents`), Projetos (`/projects`) e Assistente (`/assistant`).

## Scripts
- `npm run dev` — servidor de desenvolvimento acessível na rede local (`--host`).
- `npm run build` — checagem de tipos (`tsc -b`) e build PWA de produção (`dist/`).
- `npm run lint` — verificação de lint com ESLint.
