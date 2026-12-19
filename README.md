# DEENION

**Real-Time Multiplayer Islamic Knowledge Party Game**

Live App: [deenion-app.onrender.com](https://deenion-app.onrender.com/)

---

## Overview

Learning Islamic knowledge often feels passive or solo—long, dry reading that is hard to stay engaged with, especially for younger learners and friend groups. **DEENION** turns learning into a fast, social, real-time party game where players learn *together*.

Create a live room with friends and family, compete with rarity-based scoring, and pick up bite-sized educational insights after every round—or practice at your own pace in Solo Mode.

---

## Key Features

- **Real-Time Multiplayer Sync** — Create and join live rooms with room codes so everyone sees the same round at the same time via Socket.IO.
- **Rarity Scoring** — Correct answers that fewer players pick earn higher scores, keeping every round exciting and unpredictable.
- **Bite-Sized Insights** — Short educational explanations appear after each round so every player learns something new.
- **Solo Mode** — Practice and explore questions at your own pace anytime.
- **Mobile-First Intro** — Smooth onboarding experience designed for both mobile and desktop browsers.

---

## Tech Stack

### Frontend
- **React 18**
- **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Lucide React**

### Backend & Real-Time
- **Node.js**
- **Express**
- **Socket.IO**
- **Zod** (schema validation)

### Deployment
- **Render** (Frontend: `deenion-app.onrender.com` | Backend: `deenion.onrender.com`)

---

## Project Structure

```text
.
├── frontend/             # React 18 + TypeScript + Vite client app
├── backend/              # Node.js + Express + Socket.IO server
├── scripts/              # Utility scripts
├── presentation.html     # Standalone interactive hackathon pitch deck
├── .env.example          # Environment variable template
├── package.json
└── README.md
