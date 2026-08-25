# 💪 Bhagat Nutrition CRM

A professional supplement tracker & WhatsApp reminder tool built for Bhagat Nutrition.

## Features

- ✅ Add / Edit / Delete customers
- 📦 Track supplement name, type, servings, purchase date
- 📅 Auto-calculates days remaining from serving count
- 🔴 Visual alerts when customers are running out or expired
- 💬 5 types of WhatsApp messages (auto-personalized)
- 📱 Opens WhatsApp directly with pre-filled message
- 🌙 Dark / Light theme toggle
- 💾 Data persists in browser localStorage
- 📊 Dashboard stats at a glance
- 🔍 Search + Filter + Sort

---

## 🚀 Deploy to Vercel (Recommended)

### Option 1: Drag & Drop (Easiest)
1. Run `npm run build` — creates a `build/` folder
2. Go to [vercel.com](https://vercel.com) and sign up free
3. Drag the `build/` folder into Vercel dashboard
4. Done! Your app is live in seconds

### Option 2: GitHub + Vercel (Best for updates)
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import from GitHub
3. Framework: **Create React App**
4. Click Deploy — Vercel handles everything

### Option 3: Vercel CLI
```bash
npm install -g vercel
cd bhagat-nutrition-crm
vercel
```

---

## 🛠 Run Locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top bar with theme toggle + alerts
│   ├── StatsBar.jsx        # Dashboard stats cards
│   ├── FilterBar.jsx       # Search, filter, sort controls
│   ├── CustomerCard.jsx    # Individual customer card
│   ├── CustomerModal.jsx   # Add/Edit customer form
│   └── WhatsAppModal.jsx   # Message composer + send button
├── context/
│   └── ThemeContext.jsx    # Dark/Light theme
├── hooks/
│   └── useCustomers.js     # Data management with localStorage
├── utils/
│   └── whatsapp.js         # Message templates + WhatsApp link
├── data/
│   └── customers.json      # Seed demo data
└── App.jsx                 # Main app layout
```

---

## 💡 How It Works

1. **Add a customer** → Enter name, phone, supplement name, servings, purchase date
2. **App calculates** → Days remaining = purchase date + servings
3. **Open the app** → See who needs reordering today
4. **Click "Send WhatsApp"** → Choose message type → Click Send → Opens WhatsApp with message ready
5. **Renew** → After customer buys again, click "Mark Renewed Today" to reset their timer

---

Built with ❤️ for Bhagat Nutrition | Gurugram
