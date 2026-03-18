# EVENT CONCIERGE 🎩

[![Next.js](https://img.shields.io/badge/Next.js-000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)

A premium, full-stack AI-powered platform for corporate event planning. Built to turn natural language event descriptions into structured, high-conversion venue proposals using Google's state-of-the-art Generative AI.

## 🏗️ Architecture & Working

The application follows a modern serverless architecture where the frontend communicates with Next.js Route Handlers to orchestrate AI generation and data persistence.

### Data Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Frontend as Next.js (Client)
    participant API as Next.js API (Gemini Route)
    participant Gemini as Google Gemini 3 Flash
    participant DB as Firebase Firestore

    User->>Frontend: Enters event details
    Frontend->>API: POST /api/suggest
    API->>Gemini: Structured System Prompt + User Input
    Gemini-->>API: Returns Structured JSON (Venue, Cost, etc.)
    API->>DB: Persists Search Record (saveSearch)
    API-->>Frontend: Returns Proposal JSON
    Frontend->>User: Renders ProposalCard & Updates History
```

### Key Components:

1.  **AI Engine**: Uses a highly-optimized system prompt to ensure Gemini 3 Flash returns structured JSON with dual-currency calculations (**USD & INR**) for all proposals.
2.  **Persistence Layer**: Every generation is automatically archived in **Firebase Firestore**, ensuring that user data is persistent across sessions.
3.  **Client State**: Leveraging `framer-motion` for complex loading states and smooth transitions as search results are unveiled.

## 🛠️ Tech Stack

- **Framework**: Next.js 17 (App Router)
- **AI Integration**: Google Gemini SDK (`@google/generative-ai`)
- **Database**: Firebase Firestore (NoSQL)
- **Styling**: Tailwind CSS (Utility-first)
- **Package Manager**: Bun (Optimized runtime)

## 🚀 Local Setup Guide

Follow these steps to get the project running in your local environment.

### 1. Prerequisites

- **Node.js**: Version 18 or higher (Recommend [Node.js LTS](https://nodejs.org/))
- **Package Manager**: [Bun](https://bun.sh/) (Recommended for speed) or **npm** (comes with Node.js)
- **API Keys**:
  - [Google AI Studio Key](https://aistudio.google.com/) (Required for Gemini)
  - [Firebase Project Config](https://console.firebase.google.com/) (Required for Search History)

### 2. Configure Environment

Create a `.env.local` file in the root directory and add your keys:

```bash
# Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

### 3. Run Locally

Open your terminal in the project folder and execute:

#### Using Bun (Recommended)

```bash
# Install dependencies
bun install

# Start development server
bun run dev
```

#### Using npm

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be accessible at **[http://localhost:3000](http://localhost:3000)**. 🎉

---

**Engineered by [Ashmit Rana](https://github.com/ashmitrana24)**  
_Innovating the intersection of Generative AI and Event Management._
