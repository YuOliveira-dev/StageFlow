# StageFlow — Design System v2.1 (PWA-First)

> **Substitui a Seção 4 da especificação original (v2.0)**, atualizando os tokens de cor para conformidade WCAG AA, definindo escala tipográfica para Safari iOS/Desktop, regras de toque, elevação e motion.

---

## 1. Direção Visual e Modos de Tema

O StageFlow adota estética **Dark Premium** por padrão — reduzindo fadiga visual em bastidores, teatros e ambientes de produção — com suporte dinâmico a **Light Mode** e **System** (`DARK` | `LIGHT` | `SYSTEM`), persistido na preferência do perfil (`profiles.theme_preference`).

### 1.1 Tokens Semânticos de Cor

| Token CSS | Dark Mode (Padrão) | Light Mode | Papel Semântico |
| :--- | :--- | :--- | :--- |
| `--sf-bg` | `#0E0E12` | `#F7F6FA` | Fundo base da aplicação |
| `--sf-surface` | `#18161E` | `#FFFFFF` | Cards e containers principais |
| `--sf-surface-elevated` | `#23202B` | `#F0EDF7` | Modais, bottom sheets e estados hover |
| `--sf-border` | `rgba(255, 255, 255, 0.08)` | `rgba(24, 22, 29, 0.09)` | Bordas sutis e divisórias |
| `--sf-primary` | `#6D48B2` | `#5E3A9E` | Botões primários e CTAs (texto `#FFFFFF` com contraste ≥ 4.7:1 WCAG AA) |
| `--sf-accent` | `#B99AF0` | `#5E3A9E` | Ícones ativos, links, números de destaque |
| `--sf-primary-soft` | `rgba(185, 154, 240, 0.14)` | `#EFE8FA` | Fundo de tags ativas, chips e badges sutis |
| `--sf-text` | `#F5F2F8` | `#18161D` | Títulos, rótulos e texto principal |
| `--sf-text-secondary` | `#A9A3B3` | `#5E596B` | Metadados, subtítulos e timestamps |
| `--sf-success` | `#2F9E66` | `#1E7E4E` | Status `CONFIRMADO`, `SYNCED`, `EXECUTED` |
| `--sf-warning` | `#D69E2E` | `#B7791F` | Alertas de conflito (`CONFLICT_PENDING`) e pendências |
| `--sf-danger` | `#E5484D` | `#C53030` | Ações destrutivas (`Rejeitar`) e erros críticos |

---

## 2. Tipografia e Regras Safari iOS

- **Família**: `-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`
- **Escala Tipográfica**:
  - **Large Title (`.page-title`)**: `32px` / `700` (`line-height: 1.15`, `letter-spacing: -0.025em`)
  - **Section Title (`.section-title`)**: `14px` / `700` (`line-height: 1.3`)
  - **Card Title**: `16px` / `600` (`line-height: 1.35`)
  - **Body**: `15px` / `400` (`line-height: 1.5`)
  - **Meta / Caption**: `13px` / `500` (`line-height: 1.4`)
  - **Eyebrow**: `11px` / `600` (`letter-spacing: 0.08em`, uppercase)
- **Números Tabulares (`font-variant-numeric: tabular-nums`)**: Obrigatório em contadores do dashboard, horários da agenda e valores de cachê.
- **Regra anti-zoom no Safari iOS**: Todo `<input>`, `<textarea>` e `<select>` deve ter `font-size >= 16px` no mobile para impedir zoom automático indesejado ao focar.

---

## 3. Forma, Layout, Navegação e Touch

- **Raios de borda**:
  - `10px`: botões, tags e chips
  - `14px`: campos de busca e inputs
  - `16px`: cards principais
  - `24px`: modais e bottom sheets
- **Navegação Responsiva**:
  - **Mobile PWA (`< 768px`)**: Tab Bar inferior fixa com `backdrop-filter: blur(20px)` e `env(safe-area-inset-bottom)` para os 5 destinos principais (**Início**, **Agenda**, **Talentos**, **Projetos**, **Assistente**).
  - **Desktop (`>= 768px`)**: Barra superior flutuante centralizada com rótulos horizontais.
- **Alvos de toque (Touch Targets)**: Todo elemento interativo (`.btn`, `.tag`, `.nav-link`, `.icon-btn`) deve possuir área mínima de **`44×44px`**.

---

## 4. Motion, Estados e Acessibilidade

- **Micro-interações**:
  - Botões e cards clicáveis aplicam feedback `:active { transform: scale(0.97); }` com transição `120ms ease-out`.
  - Anéis de foco `:focus-visible` obrigatórios com `2px solid var(--sf-accent)`.
  - Transição suave (`400ms cubic-bezier(0.22, 1, 0.36, 1)`) em barras de progresso e entrada de páginas.
- **Tratamento de Estados (Seção 4.2)**:
  - **Carregamento**: Componentes `<Skeleton />` com animação *shimmer*.
  - **Lista Vazia**: Componente `<EmptyState />` com ícone, explicação clara e ação sugerida.
  - **Exclusão**: Priorizar arquivamento lógico (`archived_at`) com opção de desfazer (*Toast*).
- **Acessibilidade**: Todas as animações e transições devem ser reduzidas/desativadas sob `@media (prefers-reduced-motion: reduce)`.
