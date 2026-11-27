# StageFlow

Gestão operacional para profissionais do meio artístico e produção de eventos (produção executiva, casting e carreira artística).

## Estrutura do Repositório

```text
StageFlow/
├── web/                    # Cliente PWA (React + TypeScript + Vite + TanStack Query + vite-plugin-pwa)
├── shared/                 # Tipos e contratos TypeScript compartilhados (/api/v1)
├── docs/design-system.md   # Especificação revisada do Design System (v2.1)
└── AGENTS.md               # Diretrizes de arquitetura e desenvolvimento
```

## Como Rodar o PWA Localmente

```bash
cd web
npm install
npm run dev
```

Para testar no iPhone pela mesma rede Wi-Fi:
1. Acesse o endereço de rede exibido no terminal (ex: `http://192.168.x.x:5173`) no **Safari**.
2. Para instalar como app na tela inicial: **Compartilhar → Adicionar à Tela de Início**.
