<div align="center">

# AtomPay

### automatic bill & expense tracking, powered by your inbox.

AtomPay detects your recurring bills and subscriptions (electricity, water, gas, internet, Netflix, Spotify, etc.) straight from your email, organizes them automatically, and helps you understand where your money goes.

![React](https://img.shields.io/badge/-ReactJs-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
[![Gmail API](https://img.shields.io/badge/Gmail%20API-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](https://developers.google.com/gmail/api)
[![Neon](https://img.shields.io/badge/Neon-00E599?style=for-the-badge&logo=neon&logoColor=black)](https://neon.tech)

</div>

---

## ✨ features

| | |
|---|---|
| **Automatic detection** | connects to Gmail via OAuth 2.0 and automatically detects, classifies and normalizes invoices, receipts and due dates from services (home utilities, digital subscriptions, etc.) |
| **Smart categorization** | sorts services into categories (home, entertainment, communications, subscriptions...) |
| **Dashboard** | quick overview of current services and expenses |
| **Spending analysis** | weekly/monthly/annual breakdown, period comparison, and historical trends per service |
| **AtomScore** | custom score that summarizes overall spending health (due dates, price changes, concentration, history) |
| **Automatic insights** | proactively flags unusual increases, anomalies and trends, no query needed |
| **Expense projection** | estimates future spending based on historical behavior |
| **Scenario simulation** | preview how canceling/modifying a service or setting a savings goal would affect your budget |
| **AI Chat Assistant (Atomcito)** | ask natural-language questions about your bills and expenses |
| **Manual management** | add, edit or delete services by hand when needed |
| **Search & Filters** | find services by category, period or other criteria |
| **Reminders** | alerts for upcoming due dates and price changes |
| **Reports** | downloadable PDF summary of recurring expenses |
| **Privacy-first** | least-privilege OAuth scopes, encrypted token storage, no password access, full control to disconnect/delete data |

---

## 🧰 tech stack

- **Frontend:** React.js (TypeScript), Tailwind CSS
- **Backend:** Node.js + Express (TypeScript)
- **Database:** PostgreSQL on Neon + Prisma
- **Email Integration:** Gmail API
- **Auth:** Google OAuth 2.0
- **Chat Assistant / Automation:** n8n
- **Bot protection:** reCAPTCHA v2
- **Version control:** GitHub + GitHub Projects

---

## 🗂️ project structure

The repository is split into two independent applications that talk over REST:

```text
Atompay/
├── AtomPay/           # React SPA — dashboard, analysis, billing, simulator
└── AtomPay-Backend/   # Express API — Gmail ingestion, extraction, scoring, reports
```

### Frontend — `AtomPay/`

```text
AtomPay/
├── src/
│   ├── assets/                     # logos, icons and images
│   ├── components/                 # reusable UI, grouped by feature
│   │   ├── analysis/               # dashboard charts: AtomScore, trends, insights, comparison
│   │   │   └── AskAtomcito/        # inline “ask the assistant” drawer
│   │   ├── Atomcito/               # chat conversation UI (messages, input, container)
│   │   ├── billing/                # invoice list, manual upload, bulk actions
│   │   ├── Filters/                # FilterBy + SortBy controls
│   │   ├── gmail/                  # Gmail connection / consent flow
│   │   ├── HomeButton/             # floating “back home” action
│   │   ├── NavItem/                # navigation item + styles
│   │   ├── Notifications/          # notification bell, loader and item
│   │   ├── protectedRoute/         # auth guard for private routes
│   │   ├── settings/               # profile, password, appearance, data, files, accounts
│   │   ├── Sidebar/                # toolbar / side navigation
│   │   ├── Sidepanel/              # slide-over panels
│   │   ├── simulator/              # scenario & savings-goal simulation UI
│   │   ├── Spinner/                # loading indicator
│   │   ├── userCard/               # signed-in user summary
│   │   ├── Footer.tsx
│   │   ├── MotionButton.tsx
│   │   ├── NavDropdown.tsx
│   │   └── Navgroup.tsx
│   ├── context/
│   │   ├── AuthContext.tsx         # session, token and user state
│   │   └── PreferencesContext.tsx  # theme + language preferences
│   ├── data/
│   │   └── serviceCategories.ts    # canonical service categories
│   ├── hooks/
│   │   └── useNotifications.tsx    # polls / manages notifications
│   ├── i18n/
│   │   ├── phrases.ts              # translation keys
│   │   ├── translate.ts            # translation helper
│   │   └── translations.ts         # Spanish / English dictionaries
│   ├── pages/
│   │   ├── public/
│   │   │   ├── Home/               # landing page, hero, logos
│   │   │   ├── Login/
│   │   │   ├── Register/
│   │   │   ├── LogoMini/
│   │   │   ├── NavLogo/
│   │   │   └── Navbar.tsx
│   │   └── private/
│   │       ├── dashboard/
│   │       │   ├── Dashboard.tsx   # layout with sidebar + nested routes
│   │       │   ├── Analysis.tsx
│   │       │   ├── Billing.tsx
│   │       │   ├── Simulator.tsx
│   │       │   ├── Settings.tsx
│   │       │   └── AdminServices/  # add services / upload invoices manually
│   │       ├── Atomcito.tsx
│   │       ├── Notifications.tsx
│   │       └── VerifyEmail.tsx
│   ├── routes/
│   │   └── AppRoutes.tsx           # public + protected route graph
│   ├── services/                   # typed API clients (axios)
│   │   ├── api.ts                  # base client + auth interceptor
│   │   ├── apiError.ts
│   │   ├── analysisService.ts
│   │   ├── atomscoreService.ts
│   │   ├── billingService.ts
│   │   ├── chatservice.ts
│   │   ├── gmailService.ts
│   │   ├── notificationService.ts
│   │   ├── settingsService.ts
│   │   ├── simulationService.ts
│   │   └── userService.ts
│   ├── types/                      # shared TS types (billing, analysis, settings…)
│   ├── utils/
│   │   ├── billingFormat.ts        # currency / date / amount formatting
│   │   └── fileFormat.ts
│   ├── App.jsx
│   ├── main.jsx                    # providers: Google OAuth, Auth, Preferences
│   └── styles.css
├── scripts/                        # one-off i18n codemods and audits
├── Dockerfile                      # multi-stage build → nginx
├── nginx.conf                      # SPA fallback + /api reverse proxy
├── index.html                      # pre-paint theme/language bootstrap
├── index.css
├── vite.config.js
├── eslint.config.js
├── tsconfig.json
├── package.json
└── pnpm-workspace.yaml
```

### Backend — `AtomPay-Backend/`

```text
AtomPay-Backend/
├── src/
│   ├── config/
│   │   ├── env.ts                  # validated environment variables
│   │   ├── prisma.ts               # Prisma client + pg adapter (Neon connection)
│   │   ├── google.ts               # Google OAuth client
│   │   └── crypto.ts               # token encryption helpers
│   ├── controllers/                # HTTP layer (one per domain)
│   │   ├── auth.controller.ts
│   │   ├── users.controller.ts
│   │   ├── gmail.controller.ts
│   │   ├── billing.controller.ts
│   │   ├── analysis.controller.ts
│   │   ├── atomscoreController.ts
│   │   ├── simulation.controller.ts
│   │   ├── notification.controller.ts
│   │   ├── settings.controller.ts
│   │   ├── chat.controller.ts
│   │   ├── email.controller.ts
│   │   ├── scan.controller.ts
│   │   └── internal.controller.ts
│   ├── generated/                  # generated Prisma client
│   ├── middleware/
│   │   ├── auth.middleware.ts      # JWT session guard
│   │   └── errorHandler.ts         # 404 + centralized errors
│   ├── prisma/
│   │   ├── schema.prisma           # data model (see below)
│   │   └── migrations/
│   ├── routes/                     # Express routers, mounted in app.ts
│   ├── scripts/                    # CLI harnesses (see Scripts)
│   ├── services/                   # business logic
│   │   ├── auth.service.ts         # JWT, bcrypt, Google sign-in
│   │   ├── user.service.ts
│   │   ├── gmail.service.ts        # Gmail API, OAuth tokens, incremental sync
│   │   ├── login-scan.service.ts   # mailbox scan on login
│   │   ├── extraction.service.ts   # PDF / OCR / HTML / body parsing
│   │   ├── ocr.service.ts          # local Tesseract (spa + eng)
│   │   ├── llm.service.ts          # Ollama fallback extraction
│   │   ├── intent.service.ts       # “is this a bill?” classification
│   │   ├── providers.ts            # registry of known senders & parsers
│   │   ├── billing.service.ts      # services, invoices, payments
│   │   ├── analysis.service.ts     # aggregations & historical trends
│   │   ├── atomscore.service.ts    # spending-health score
│   │   ├── simulation.service.ts   # scenarios & savings goals
│   │   ├── notification.service.ts
│   │   ├── settings.service.ts
│   │   ├── chat.service.ts         # assistant conversations
│   │   ├── storage.service.ts      # uploads / attachments on disk
│   │   └── email.service.ts        # verification & transactional mail
│   ├── types/                      # shared backend types + Express augmentation
│   ├── utils/
│   │   └── text.ts                 # normalization helpers
│   ├── app.ts                      # middleware, route mounting, error handlers
│   └── server.ts                   # HTTP server + graceful shutdown
├── migrations/                     # Prisma migration history (app + snapshots)
├── n8n/
│   ├── README.md                   # local n8n setup guide
│   └── workflow-scan-casillas.json # scheduled scan workflow
├── scripts/
│   └── seed-notifications.ts
├── eng.traineddata                 # Tesseract English model
├── spa.traineddata                 # Tesseract Spanish model
├── Dockerfile                      # multi-stage build → Node 22 runner
├── prisma.config.ts
├── .env.example                    # every required variable, documented
├── tsconfig.json
└── package.json
```

> The database is hosted on **Neon** (serverless PostgreSQL). `DATABASE_URL` in `.env` is the pooled Neon connection string.
>
> Attachments and uploaded receipts live in `UPLOAD_DIR` (default `uploads/`), created at runtime and excluded from git.

---

## 🧭 architecture

End-to-end flow of a single email:

```text
        Gmail (OAuth 2.0, read-only)
                   │
                   ▼
        ┌─────────────────────┐
        │  Gmail ingestion    │  gmail.service → extraction.service
        └─────────────────────┘
                   │  amount sources, in priority order:
                   │  1. attached PDF  2. attached photo (OCR)
                   │  3. images inside the HTML  4. email body
                   ▼
        ┌─────────────────────┐
        │  Classification     │  providers registry → deterministic rules
        │                     │  → intent.service → Ollama (only if rules fail)
        └─────────────────────┘
                   │  normalized invoice: amount, currency, due date, period
                   ▼
        ┌─────────────────────┐
        │  Neon PostgreSQL    │  Prisma models (invoices, services, scores…)
        └─────────────────────┘
                   ▲                         ▲
                   │ REST /api               │ POST /api/internal/scan
        ┌─────────────────────┐   ┌─────────────────────┐
        │  React SPA          │   │  n8n (daily cron)   │
        │  Vite + Tailwind    │   │  triggers the scan  │
        └─────────────────────┘   └─────────────────────┘
```

### Where each concern lives

| Concern | Frontend | Backend |
|---|---|---|
| Auth & session | `context/AuthContext.tsx`, `api.ts` interceptor | `auth.controller`, `auth.service`, `auth.middleware` |
| Gmail connection | `components/gmail`, `gmailService` | `gmail.controller`, `gmail.service` |
| Bill extraction | — | `extraction`, `ocr`, `intent`, `llm`, `providers` |
| Billing & invoices | `components/billing`, `pages/.../Billing` | `billing.controller`, `billing.service` |
| Analysis & AtomScore | `components/analysis`, `analysisService`, `atomscoreService` | `analysis.service`, `atomscore.service` |
| Simulator | `components/simulator`, `simulationService` | `simulation.service` |
| Assistant (Atomcito) | `components/Atomcito`, `chatservice` | `chat.service` + n8n chat |
| Settings & privacy | `components/settings`, `settingsService` | `settings.service`, `storage.service` |

---

## 🧱 data model

Defined in `AtomPay-Backend/src/prisma/schema.prisma` and stored in Neon; grouped by responsibility:

| Group | Models |
|---|---|
| **Account** | `User`, `Notification`, `UserFile` |
| **Ingestion** | `GmailAccount`, `GmailMessage`, `EmailAttachment`, `ProcessingRun` |
| **Billing** | `Category`, `Service`, `ServiceSource`, `SenderRule`, `Invoice`, `InvoiceItem`, `Consumption`, `Payment` |
| **Intelligence** | `ExpenseSnapshot`, `AtomScore`, `FinancialInsight`, `Simulation`, `SimulationItem`, `Report` |
| **Assistant** | `ChatBotRegistry`, `ChatMessage`, `ChatKnowledgeItem`, `n8n_chat_histories` |

---

## 🔌 api surface

All routes are mounted in `src/app.ts` and versioned under `/api`:

| Prefix | Purpose |
|---|---|
| `/api/auth` | register, login, Google sign-in, email verification |
| `/api/users` | profile and account lifecycle |
| `/api/gmail` | OAuth connect/callback, accounts, manual sync |
| `/api/billing` | services, invoices, manual uploads, payments |
| `/api/analysis` | period breakdowns, trends, comparisons |
| `/api/atomScore` | spending-health score |
| `/api/simulations` | scenarios and savings goals |
| `/api/notifications` | reminders and read state |
| `/api/settings` | preferences, appearance, data export/deletion |
| `/api/chat` | assistant conversations |
| `/api/internal` | token-protected endpoints for n8n (`/scan`, `/health`) |

---

## 🚀 quick start

### Backend

```bash
cd AtomPay-Backend
cp .env.example .env          # Neon DATABASE_URL, JWT, Google and n8n values
pnpm install
pnpm exec prisma generate
pnpm dev                      # http://localhost:3001
```

Required variables are documented in `AtomPay-Backend/.env.example`. `DATABASE_URL` points to your **Neon** project (with `sslmode=require`), and `TOKEN_ENCRYPTION_KEY` must be a stable 32-byte key.

### Frontend

```bash
cd AtomPay
pnpm install
# create .env with VITE_GOOGLE_CLIENT_ID=<your Google client id>
pnpm dev
```

### Automation (optional)

Scheduled scanning runs through n8n — see `AtomPay-Backend/n8n/README.md`.

---

## 📜 scripts

| Frontend | Description |
|---|---|
| `pnpm dev` | Vite dev server |
| `pnpm build` | production build |
| `pnpm preview` | preview the built app |
| `pnpm lint` | ESLint |

| Backend | Description |
|---|---|
| `pnpm dev` | `tsx watch` on `src/server.ts` |
| `pnpm build` / `pnpm start` | compile with `tsc` / run `dist` |
| `pnpm inbox` | inspect the Gmail inbox pipeline |
| `pnpm diag` | environment & connectivity diagnostics |
| `pnpm ocr:test` | exercise local OCR |
| `pnpm llm:test` | exercise the Ollama fallback |
| `pnpm intent:test` | test bill/not-bill classification |
| `pnpm analysis:test` | test aggregations |
| `pnpm simulation:test` | test scenarios |
| `pnpm providers:test` / `pnpm providers:list` | validate / list known providers |

---

<div align="center">

<sub>Built with care — your bills, finally in one place.</sub>

</div>
