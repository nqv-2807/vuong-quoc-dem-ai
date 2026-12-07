# Vuong Quoc Dem — AI-Assisted E-Commerce & Admin Platform

A modern D2C mattress e-commerce storefront and admin management dashboard built with **React 19**, **TypeScript**, **Firebase**, **Zustand**, **TanStack Query**, and **Google Gemini 1.5 Flash** multimodal AI.

## Key Features

- **AI Room Decor Advisor (Gemini Vision):** Upload a bedroom photo (`DecorAdvisor`) to analyze interior style, primary colors, and receive structured JSON hex color palette & bedding recommendations.
- **AI Sleep Consultant Chatbot (`ChatWidget`):** Context-aware conversational assistant recommending products based on sleep posture and back-support preferences.
- **Storefront & Cart:** Catalog filtering, custom order requests, and slide-over shopping cart drawer.
- **Protected Admin Dashboard:** Route-guarded (`ProtectedRoute`) admin suite with KPI analytics grid and Kanban order tracking board.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, Zustand, TanStack Query, React Router
- **AI Integration:** Google Gemini API (`gemini-1.5-flash-latest` text & multimodal vision)
- **Backend / Auth:** Firebase Authentication & Cloud Firestore

## Setup

```bash
cp .env.example .env.local
# Fill in your Firebase & Gemini API keys in .env.local
npm install
npm run dev
```
