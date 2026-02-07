# Cashflow 13

A simple, beautiful 13-week cash flow forecaster for solopreneurs and small businesses.

![Cashflow 13](https://img.shields.io/badge/version-1.0.0-blue)

## Features

- 📊 **13-week forecast grid** — See your projected cash position for the next quarter
- 💰 **Income & expenses** — Add one-time or recurring transactions (weekly/biweekly/monthly)
- 🎨 **Color-coded status** — Green (healthy), yellow (tight), red (danger)
- 💾 **Local storage** — Your data stays on your device, no account needed
- 🌙 **Dark mode** — Easy on the eyes, Linear/Raycast-inspired design

## Tech Stack

- Vite + React + TypeScript
- CSS Modules (no Tailwind)
- localStorage persistence
- System fonts

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel

```bash
npx vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

## Usage

1. Set your **current balance** (click to edit)
2. Set your **warning threshold** (when balance goes below this, weeks turn yellow)
3. Add your income and expenses:
   - Choose income or expense
   - Enter description and amount
   - Set start date
   - Choose recurrence (one-time, weekly, biweekly, monthly)
4. Watch your 13-week forecast update in real-time

## Philosophy

Built for the "update every Monday" crowd who use spreadsheets today. Simple enough for a solopreneur, beautiful enough to actually use.

## License

MIT
