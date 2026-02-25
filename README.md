# 🎯 BetTracker

A personal sports betting management dashboard built with Next.js 16, TypeScript, TailwindCSS v4, and shadcn. Track bets, monitor bankroll health, analyse performance trends, and manage risk — all in one clean interface.

---

## ✨ Features

### 📊 Dashboard
- Current bankroll, total P/L, ROI, win rate at a glance
- Unit size tracker (auto-recalculates with bankroll)
- Streak monitor (current, longest win/loss)
- Fully responsive card grid

### 📋 Bet Management
- Add, edit, delete bets
- Full bet detail: sport, league, event, market, odds, stake, status, notes
- Auto-calculated profit/loss on settlement
- Filter by status, sport, and free-text search
- Sorted by most recent

### 📈 Analytics
- Cumulative profit/loss over time (area chart)
- Rolling ROI trend (line chart)
- Profit by sport (bar chart)
- Monthly performance with win rate overlay (composed chart)
- Per-sport stats table (bets, W/L, win rate, ROI, net P/L)

### ⚙️ Settings & Risk Tools
- Configurable initial bankroll, unit size, and currency symbol
- Stake calculator with max risk enforcement and expected value
- Live exposure monitor — see all pending bets and % of bankroll at risk
- High-exposure warning (>20% bankroll)

### 🎨 Theme System
- Light / Dark / System mode
- 6 accent colour options (Neutral, Blue, Green, Orange, Rose, Violet)
- Persistent via `localStorage`
- Collapsible sidebar with tooltips

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.1.6 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | TailwindCSS v4.2 |
| UI Components | shadcn (New York style) |
| Charts | Recharts |
| Icons | Lucide React |
| Database | PostgreSQL via Prisma ORM |
| Package Manager | pnpm |
| Bundler | Turbopack |

---

## 📁 Project Structure

```
betting-dashboard/
├── app/
│   ├── (dashboard)/          # Route group — all main pages
│   │   ├── analytics/
│   │   ├── bets/
│   │   ├── dashboard/
│   │   ├── settings/
│   │   └── layout.tsx        # Sidebar shell
│   ├── api/                  # REST API routes
│   │   ├── analytics/
│   │   ├── bankroll/
│   │   │   └── config/
│   │   ├── bets/
│   │   │   └── [id]/
│   │   └── risk/
│   ├── globals.css
│   ├── layout.tsx            # Root layout + ThemeProvider
│   └── page.tsx              # Redirects to /dashboard
├── components/
│   ├── analytics/            # Chart components + hook
│   ├── bets/                 # Table, form, filters + hook
│   ├── dashboard/            # Metric cards + hook
│   ├── layout/               # Sidebar, theme toggle, colour selector
│   ├── settings/             # Config form, calculator, exposure + hooks
│   └── ui/                   # shadcn generated components
├── lib/
│   ├── calculations.ts       # Pure domain functions (no side effects)
│   ├── constants.ts          # Sport and status enums/labels
│   ├── store.ts              # Prisma data access layer
│   ├── theme-colors.ts       # Accent colour definitions
│   └── utils.ts              # cn(), formatters, helpers
├── services/
│   ├── bankroll.service.ts   # Bankroll application logic
│   └── bet.service.ts        # Bet application logic
├── types/
│   ├── bankroll.ts           # BankrollConfig, BankrollMetrics, AnalyticsData
│   └── bet.ts                # Bet, CreateBetInput, UpdateBetInput
└── prisma/
    └── schema.prisma
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v20 or v22
- pnpm v9+
- PostgreSQL database (local or hosted — [Neon](https://neon.tech) recommended for free tier)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/betting-dashboard.git
cd betting-dashboard
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
```

### 4. Run database migrations

```bash
pnpm dlx prisma migrate dev --name init
pnpm dlx prisma generate
```

### 5. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to `/dashboard`.

---

## 🌐 Deployment (Vercel)

### 1. Push to GitHub

```bash
git add .
git commit -m "initial commit"
git push origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and import your repository
2. Add the `DATABASE_URL` environment variable in **Settings → Environment Variables**
3. Click **Deploy**

### 3. Run migrations in production

```bash
pnpm dlx prisma migrate deploy
```

Or add it as a Vercel build command:
```
prisma migrate deploy && next build
```

---

## 🧮 Calculation Reference

All business logic lives in `lib/calculations.ts` as pure functions with no side effects.

| Function | Description |
|---|---|
| `calculateProfit(bet)` | Net P/L for a single bet |
| `calculateTotalProfit(bets)` | Sum of all settled bet profits |
| `calculateCurrentBankroll(initial, bets)` | Initial + total profit |
| `calculateROI(bets)` | Total profit ÷ total staked |
| `calculateWinRate(bets)` | Won ÷ (Won + Lost) |
| `calculateUnitValue(bankroll, unitPct)` | 1 unit in currency |
| `calculateStreaks(bets)` | Longest win/loss + current streak |
| `calculateBankrollMetrics(config, bets)` | All metrics in one call |
| `calculateDailyProfit(bets)` | Daily + cumulative P/L series |
| `calculateSportStats(bets)` | Per-sport breakdown |
| `calculateMonthlyPerformance(bets)` | Monthly aggregation |
| `calculateROIOverTime(bets)` | Rolling ROI series |
| `calculateSuggestedStake(...)` | Stake suggestion + EV |
| `calculateExposure(bets, bankroll)` | Pending bets risk summary |

---

## 🔌 API Reference

### Bankroll

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/bankroll` | Get all metrics |
| `GET` | `/api/bankroll/config` | Get config |
| `PATCH` | `/api/bankroll/config` | Update config |

### Bets

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/bets` | List all bets |
| `POST` | `/api/bets` | Create a bet |
| `GET` | `/api/bets/:id` | Get single bet |
| `PATCH` | `/api/bets/:id` | Update a bet |
| `DELETE` | `/api/bets/:id` | Delete a bet |

### Analytics & Risk

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/analytics` | All chart data |
| `GET` | `/api/risk` | Exposure summary |

---

## 🗺 Roadmap

- [ ] Persistent auth (Clerk)
- [ ] CSV export (`GET /api/bets/export`)
- [ ] Mobile bottom navigation
- [ ] Bet tags / custom categories
- [ ] Dashboard quick-add floating button
- [ ] Notification on high exposure

---

## 📄 License

MIT — personal use, fork freely.