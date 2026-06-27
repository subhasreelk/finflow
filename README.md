# FinFlow 💸

> A personal finance tracker for college students — dark, edgy, and built to be shipped.

---

## What it does

FinFlow lets you upload your bank statement (CSV), automatically categorises every transaction, and gives you a clean dashboard with spending breakdowns, budget tracking, and 6-month trend charts — all in a dark green UI inspired by Borderless and Cryptopoint.

**Core features**

- 🏦 Upload bank CSV from any Indian bank (HDFC, SBI, Axis, ICICI)
- 🏷️ Auto-categorise transactions — Food, Transport, Shopping, Bills, Entertainment, Health
- 📊 Analytics — donut chart by category, 6-month bar chart trend
- 💰 Budget control — set monthly limits per category, see over-budget alerts
- 📄 PDF export — download a monthly summary report
- 🔐 JWT authentication — register and login
- 📱 Mobile-first, responsive on all screen sizes

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React 19, Vite, TailwindCSS, Recharts, TanStack Query, React Router v7 |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB Atlas (free tier) |
| Auth | JWT + bcryptjs |
| File upload | Multer + PapaParse |
| PDF generation | pdfkit |
| Fonts | Syne (display) + DM Sans (body) |
| Icons | Tabler Icons webfont |
| Deployment | Vercel (frontend) + Render (backend) |

---

## Project structure

```
finflow/
├── client/                     # React frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js        # Axios instance with auth interceptor
│   │   ├── components/
│   │   │   ├── BottomNav.jsx   # Fixed bottom navigation bar
│   │   │   ├── CSVUploader.jsx # Drag-and-drop CSV upload component
│   │   │   ├── Loader.jsx      # Animated coin conveyor boot screen
│   │   │   └── ProtectedRoute.jsx
│   │   ├── hooks/
│   │   │   └── useTransactions.js
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx   # Balance card, spending bars, recent txns
│   │   │   ├── Expenses.jsx    # Full transaction list with category edit
│   │   │   ├── Budget.jsx      # Monthly budget limits with progress bars
│   │   │   └── Analytics.jsx   # Charts + PDF download
│   │   ├── App.jsx
│   │   ├── main.jsx            # Entry — mounts Loader then App
│   │   └── index.css
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── server/                     # Node.js backend
    ├── src/
    │   ├── config/
    │   │   └── categories.js   # Keyword → category dictionary
    │   ├── middleware/
    │   │   └── auth.js         # JWT verification middleware
    │   ├── models/
    │   │   ├── User.js
    │   │   ├── Transaction.js
    │   │   └── Budget.js
    │   ├── routes/
    │   │   ├── auth.js         # POST /register, POST /login
    │   │   ├── transactions.js # POST /upload, GET /, PATCH /:id/category
    │   │   ├── budgets.js      # POST /, GET /
    │   │   ├── analytics.js    # GET /summary, /by-category, /trend
    │   │   └── reports.js      # GET /pdf
    │   └── index.js
    ├── .env                    # ← you create this (never commit)
    └── package.json
```

---

## Getting started locally

### Prerequisites

- Node.js 20+
- A free [MongoDB Atlas](https://mongodb.com/atlas) account
- Git

### 1 — Clone the repo

```bash
git clone https://github.com/subhasreelk/finflow.git
cd finflow
```

### 2 — Set up the backend

```bash
cd server
npm install
```

Create a `.env` file in `server/` (never commit this):

```env
PORT=5000
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster.mongodb.net/finflow?retryWrites=true&w=majority
JWT_SECRET=finflow_change_this_to_something_long_and_random
CLIENT_URL=http://localhost:5173
```

Replace `YOUR_USER` and `YOUR_PASSWORD` with your MongoDB Atlas credentials.

Start the backend:

```bash
npm run dev
# ✅ MongoDB connected
# 🚀 Server on port 5000
```

### 3 — Set up the frontend

```bash
cd ../client
npm install
npm run dev
# ➜ Local: http://localhost:5173/
```

Open [http://localhost:5173](http://localhost:5173) — the coin loader plays, then you land on the Login page.

### 4 — Register and upload a CSV

1. Click **Sign up** → create an account
2. On the Dashboard, tap **"Tap to upload bank CSV"**
3. Upload any CSV from your bank (HDFC, SBI, Axis all work)
4. Your transactions are parsed, categorised, and shown instantly

---

## API endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/register` | — | Create account |
| POST | `/api/auth/login` | — | Login, returns JWT |
| POST | `/api/transactions/upload` | ✅ | Upload + parse CSV |
| GET | `/api/transactions?month=YYYY-MM` | ✅ | List transactions |
| PATCH | `/api/transactions/:id/category` | ✅ | Fix a category |
| POST | `/api/budgets` | ✅ | Set a budget |
| GET | `/api/budgets?month=YYYY-MM` | ✅ | Budgets vs actual spend |
| GET | `/api/analytics/summary?month=YYYY-MM` | ✅ | Income, spent, saved |
| GET | `/api/analytics/by-category?month=YYYY-MM` | ✅ | Category breakdown |
| GET | `/api/analytics/trend?months=6` | ✅ | Monthly trend data |
| GET | `/api/reports/pdf?month=YYYY-MM` | ✅ | Download PDF report |

---

## Supported bank CSV formats

FinFlow auto-detects the column layout for:

| Bank | Date column | Description column |
|------|-------------|-------------------|
| HDFC | `Date` | `Narration` |
| SBI | `Txn Date` | `Description` |
| Axis | `Transaction Date` | `Transaction Details` |
| ICICI | `Transaction Date` | `Transaction Remarks` |

For any other bank, the parser will still attempt to find date and description columns by keyword matching.

---

## Deploying

### Frontend → Vercel

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project → select `finflow`
3. Set **Root directory** to `client`
4. Add environment variable: `VITE_API_URL = https://your-render-url.onrender.com/api`
5. Deploy

### Backend → Render

1. Go to [render.com](https://render.com) → New Web Service → Connect repo
2. **Root directory**: `server`
3. **Build command**: `npm install`
4. **Start command**: `npm start`
5. Add all `.env` variables under the **Environment** tab
6. Deploy

---

## Design reference

The UI is inspired by the **Borderless** fintech app and **Cryptopoint** calculator:
- Near-black `#060606` background
- Electric green `#22c55e` / `#4ade80` as the single accent colour
- **Syne** (800 weight) for all headings, amounts, and the logo
- **DM Sans** for body text, labels, and metadata
- Animated coin conveyor loader on every page boot
- Ghost large text in the background of auth pages

---

## Screenshots

| Login | Dashboard | Analytics |
|-------|-----------|-----------|
| Dark themed auth | Balance card + spending bars | Donut chart + 6-month trend |

---

## Roadmap

- [ ] Google OAuth login
- [ ] Email budget alerts via Nodemailer
- [ ] Recurring expense detection
- [ ] Export to Google Sheets
- [ ] Docker Compose setup
- [ ] PWA / offline support

---

## License

MIT — use it, fork it, ship it.
