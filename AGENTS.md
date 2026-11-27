# StageFlow — Instruções do Projeto (PWA + Backend Java)

Este repositório segue uma arquitetura **PWA-first (Progressive Web App)** para atender tanto dispositivos móveis (iOS/Android via Safari/Chrome instalável na Tela de Início) quanto Desktop em uma única base de código web.

## Arquitetura Geral

- **`web/`**: Cliente PWA principal (**React 19 + Vite + TypeScript + React Router + TanStack Query + `vite-plugin-pwa`**).
  - **Design System v2.1** ([docs/design-system.md](docs/design-system.md)): Estética **Dark Premium** (`#0E0E12` fundo, `#18161E` superfície, `#6D48B2` primária, `#B99AF0` accent, `#2F9E66` sucesso) com suporte dinâmico a **Light Mode** (`#F7F6FA`).
  - Layout responsivo *mobile-first* com barra de abas inferior no celular (estilo iOS standalone com `env(safe-area-inset-bottom)`) e barra superior flutuante no desktop.
  - Meta tags Safari iOS (`apple-mobile-web-app-capable`, `apple-mobile-web-app-status-bar-style="black-translucent"`) e Service Worker via Workbox (`vite-plugin-pwa`).
- **`shared/`**: Contratos e tipos TypeScript compartilhados (`Talent`, `StageEvent`, `Project`, `Task`, `AgentAction`, `ApiResponse<T>`).
- **Backend API** *(Java 21 + Spring Boot 3.x)*: API REST `/api/v1`, PostgreSQL (Supabase), Flyway, Google Calendar Sync e Stage Assistant (Spring AI).

## Substituição de Recursos Nativos (Migração iOS Nativo -> PWA)

- **Armazenamento de Tokens**: `sessionStorage` / `localStorage` (ou cookies `HttpOnly` via BFF) em `web/src/services/auth-storage.ts`, substituindo `expo-secure-store`.
- **Importação Assistida**: Ingestão direta pela interface PWA (colar texto/upload de arquivo ou Web Share API quando suportado pelo navegador), substituindo a iOS Share Extension nativa.
- **Instalação no iPhone**: Pelo Safari, toque em **Compartilhar → Adicionar à Tela de Início** (sem necessidade de Mac, Xcode, EAS Build ou conta Apple Developer).

## Comandos Principais (`web/`)

```bash
cd web
npm install          # Instalar dependências
npm run dev          # Iniciar servidor de desenvolvimento (--host para testar no celular na mesma rede)
npm run build        # Typecheck (tsc -b) + build de produção PWA (gera sw.js e manifest.webmanifest)
npm run lint         # Verificar regras ESLint
npm run preview      # Testar build de produção localmente
```

Sempre execute `npm run lint` e `npm run build` em `web/` antes de concluir qualquer tarefa.
