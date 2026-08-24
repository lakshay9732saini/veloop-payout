# VELOOP Rewards – Payout Page

A complete redesign of the VELOOP Rewards payout experience — built as a premium, fintech-inspired redemption flow for UPI, Amazon, and Google Play payouts.

---

## Project Overview

This project is the **Task 12** submission for the VELOOP Rewards Frontend Development internship. It is a complete rebuild of the three payout pages into a unified, modern, and professional redemption experience.

---

## Supported Payout Methods

| Method | Type | Delivery |
|---|---|---|
| **UPI** | Cash transfer | UPI ID |
| **Amazon** | Amazon Pay Gift Card | Email |
| **Google Play** | Google Play Gift Card | Email |

---

## Features

- **Dynamic method switching** via URL query param (`?method=upi`, `?method=amazon`, `?method=googlePlay`)
- **Available VE balance** display with refresh and info modal
- **Reward option cards** with live eligibility states (Eligible / Locked / Selected)
- **Progress to next reward** animated progress bar
- **Reward comparison table** for quick overview
- **Redemption modal** — 2-step flow: Enter Details → Review & Confirm
- **UPI ID validation** with format checking
- **Email validation** for gift card methods
- **Success modal** with reference ID
- **Error state** with retry option
- **Trust & security section** with checklist accordion
- **FAQ section** with accordion
- **Method-specific visual identity** (UPI purple, Amazon orange, Google Play green)
- **Fully responsive** — mobile (320px+), tablet, laptop, desktop, large screens
- **Mobile bottom sheet** modal on small screens
- **Keyboard accessible** — focus states, ARIA labels, roles
- **Smooth animations** — card hover, modal entrance, progress bar, success pop

---

## Redemption Flow

```
Choose Method → Check Balance → Select Reward → Check Eligibility
→ Click Redeem → Enter Details (UPI ID / Email)
→ Review Summary → Confirm & Redeem → Success / Error State
```

---

## Technology Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool |
| React Router DOM | Client-side routing |
| Bootstrap 5 | Base CSS reset / utilities |
| CSS Modules | Component-scoped styling |
| Lucide React | Icons |
| React Icons | Brand icons (Amazon, Google Pay) |

---

## Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd veloop-payout

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## Development Commands

```bash
npm run dev       # Start local dev server (http://localhost:5173)
npm run build     # Production build → /dist
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## Folder Structure

```
veloop-payout/
├── public/
│   └── _redirects          # Netlify SPA redirect
├── src/
│   ├── components/
│   │   ├── PayoutHeader/
│   │   ├── BalanceSummary/
│   │   ├── PayoutMethodSelector/
│   │   ├── MethodIllustration/
│   │   ├── RewardOptionCard/
│   │   ├── EligibilityStatus/
│   │   ├── RedemptionProgress/
│   │   ├── RedemptionModal/
│   │   ├── SuccessModal/
│   │   ├── TrustSection/
│   │   └── PayoutFAQ/
│   ├── data/
│   │   └── payoutOptions.js  ← All payout config (VE values, options, FAQs)
│   ├── pages/
│   │   └── Payout/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vercel.json             # Vercel SPA routing
├── vite.config.js
└── package.json
```

---

## Payout Data

All payout options, VE requirements, and FAQs are in `src/data/payoutOptions.js`. Replace the static values with API responses when backend integration is ready.

**Current VE requirements:**

| Reward | UPI | Amazon | Google Play |
|---|---|---|---|
| ₹10 | 2,400 VEs | 2,500 VEs | 2,500 VEs |
| ₹25 | 5,800 VEs | 6,000 VEs | 6,000 VEs |
| ₹50 | 11,000 VEs | 11,500 VEs | 11,500 VEs |
| ₹100 | 21,000 VEs | 22,000 VEs | 22,000 VEs |

---

## Responsive Design

| Breakpoint | Layout |
|---|---|
| 320px+ | Single column, stacked cards 2×2 |
| 600px+ | Single column |
| 900px+ | Two-column grid |
| 1100px+ | Two-column with wider sidebar |
| 1440px+ | Max-width 1200px centered |

---

## Routes

```
/Payout?method=upi
/Payout?method=amazon
/Payout?method=googlePlay
```

The root `/` redirects to `/Payout?method=upi`.

---

## Deployment

### Vercel (recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

The `vercel.json` at the project root handles SPA routing.

### Netlify

The `public/_redirects` file handles SPA routing. Import the repository in Netlify and set:
- Build command: `npm run build`
- Publish directory: `dist`

---

## Author

Internship Task 12 – VELOOP Rewards Frontend Development  
Submitted: August 2026
