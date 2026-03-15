# Nexus Dashboard — React Application

A full-featured, responsive dashboard application built with React.js, featuring a modern design system with dark/light theming, rich charts, and complete CRUD-ready screens.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open http://localhost:5173
```

**Demo login:** Any email + password (6+ chars)  
**Demo OTP:** Any 6 digits

---

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── SignIn.jsx         # Sign in with validation
│   │   ├── SignUp.jsx         # Sign up with password strength meter
│   │   └── VerifyOTP.jsx      # 6-digit OTP screen with resend timer
│   ├── dashboard/
│   │   └── Dashboard.jsx      # Stats cards + area/bar charts + recent orders
│   ├── layout/
│   │   ├── AppLayout.jsx      # Main layout shell with sidebar + topbar
│   │   ├── Sidebar.jsx        # Collapsible nav sidebar (desktop + mobile drawer)
│   │   └── Topbar.jsx         # Search, notifications, avatar, theme toggle
│   ├── products/
│   │   ├── Products.jsx       # Grid/list view, filters, search, pagination
│   │   └── ProductDetailModal.jsx  # Product detail modal with tabs
│   └── shared/
│       ├── Pagination.jsx     # Reusable smart pagination
│       └── Toast.jsx          # Animated toast notifications
├── context/
│   ├── AuthContext.jsx        # Auth state with localStorage persistence
│   └── ThemeContext.jsx       # Dark/light theme with CSS variables
├── data/
│   └── mockData.js            # Mock products, users, orders, chart data
├── pages/
│   ├── Analytics.jsx          # Line + bar + pie charts, KPI cards
│   ├── OrdersList.jsx         # Full orders table with status filter tabs
│   ├── Registration.jsx       # 2-step form with full validation
│   ├── Settings.jsx           # Profile, appearance, notifications, security
│   └── UsersList.jsx          # Users table with search + role badges
├── styles/
│   └── globals.css            # Complete design system (800+ lines)
├── App.jsx                    # Routes + auth guards
└── main.jsx                   # Entry point
```

---

## 🖥️ Screens

| Screen | Route | Description |
|---|---|---|
| Sign In | `/signin` | Email + password with validation |
| Sign Up | `/signup` | Registration with password strength indicator |
| Verify OTP | `/verify-otp` | 6-digit OTP with auto-advance + resend |
| Dashboard | `/dashboard` | Stats cards, area chart, bar chart, orders table |
| Products | `/products` | Grid/list view, category filters, search, modal |
| Orders | `/list` | Full orders table with 5 status tabs, pagination |
| Users | `/users` | Team members with roles, status badges |
| Analytics | `/analytics` | Line chart, bar chart, donut chart, KPIs |
| Registration | `/registration` | 2-step form with stepper progress |
| Settings | `/settings` | Profile, appearance, notifications, security |

---

## ✨ Features

### Core
- ✅ **Responsive layout** — Mobile, tablet, desktop
- ✅ **Sidebar navigation** — Collapsible on desktop, drawer on mobile
- ✅ **Dark / Light theme toggle** — Persisted to localStorage
- ✅ **Auth guards** — Protected routes, public routes

### Dashboard
- ✅ **4 KPI stat cards** with trend indicators
- ✅ **Area chart** — Revenue vs Profit (Recharts)
- ✅ **Bar chart** — Monthly orders
- ✅ **Recent orders table** with status badges

### Products
- ✅ **Grid & List view toggle**
- ✅ **Category filter chips**
- ✅ **Search** by name or brand
- ✅ **Sort** by name, price, rating
- ✅ **Pagination** (8 items per page)
- ✅ **Product detail modal** with tabs, quantity selector

### Forms
- ✅ **2-step registration form** with visual stepper
- ✅ **Real-time validation** on all fields
- ✅ **Password strength meter** on sign up

### Analytics
- ✅ **Line chart** — Revenue vs Profit for full year
- ✅ **Bar chart** — Weekly visitors
- ✅ **Pie / Donut chart** — Sales by category

---

## 🛠 Tech Stack

| Tech | Version | Purpose |
|---|---|---|
| React | 18.2 | UI framework |
| React Router | 6.22 | Client-side routing |
| Recharts | 2.12 | Charts & data visualization |
| Lucide React | 0.364 | Icon library |
| Vite | 5.2 | Build tool |

**No UI framework dependencies** — All components are hand-crafted with pure CSS.

---

## 🎨 Design System

The design system lives in `src/styles/globals.css` and uses CSS custom properties for theming:

```css
/* Key variables (auto-switch on data-theme="dark") */
--bg-primary, --bg-secondary, --bg-card
--text-primary, --text-secondary, --text-muted
--accent-primary: #e8531a  (orange-red)
--accent-blue, --accent-green, --accent-purple
--border, --shadow-sm, --shadow-md, --shadow-lg
--font-display: 'Syne'
--font-body: 'DM Sans'
```

---

## 📦 Build for Production

```bash
npm run build
# Output in /dist — deploy to any static host (Vercel, Netlify, etc.)
```
