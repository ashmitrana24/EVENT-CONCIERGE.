# AI Event Concierge 🎩

A premium, full-stack AI-powered platform for corporate event planning. Built to turn natural language event descriptions into structured venue proposals effortlessly.

## ✨ Features

- **AI Venue Proposal**: Describe your event in plain English, and our concierge (Gemini AI) will suggest the perfect venue.
- **Structured Data**: Get detailed results including venue name, location, estimated cost, and justifications.
- **Search History**: All inquiries and proposals are saved to Firebase and persist across refreshes.
- **Premium UI**: Modern dark/light interface with glassmorphism, smooth animations (Framer Motion), and responsive layout.

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend**: Next.js API Routes (Route Handlers)
- **AI**: Google Gemini Pro (via `@google/generative-ai`)
- **Database**: Firebase Firestore

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (Latest LTS)
- A [Google AI Studio](https://aistudio.google.com/) API Key (Free)
- A [Firebase Project](https://console.firebase.google.com/)

### 2. Setup Environment Variables
Create a `.env.local` file in the root directory:
```env
GEMINI_API_KEY=your_gemini_key

NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Installation
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to start planning.

## 📝 Assignment Requirements Covered
- [x] Natural Language Input API Route
- [x] LLM Integration (Gemini)
- [x] Structured JSON Response
- [x] Firebase Firestore persistence
- [x] Clear Loading States (AI animations)
- [x] History of previous searches
- [x] Professional UI/UX
