# 🚀 IdeaForge AI: The Ultimate Product Studio

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react)
![Node](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=node.js)
![AI](https://img.shields.io/badge/AI-Google%20Gemini-4285F4?logo=google)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**IdeaForge AI** is a premium, full-stack product development engine that transforms raw concepts into high-fidelity product architectures, roadmaps, and MVPs. Built for founders, architects, and dreamers, it leverages cutting-edge Generative AI to bridge the gap between "what if" and "here is how."

---

## ✨ Key Features

- **🧠 Intelligent Synthesis**: Transform a single sentence into a full product breakdown (Audience, Value Prop, Features).
- **🗺️ Execution Roadmaps**: Automatically generated timelines with phase-by-phase milestones.
- **💻 MVP Builder**: Get functional code snippets and technical architectures for your specific stack.
- **💬 Continuous Refinement**: A "Nexus Chat" interface that allows you to talk to the AI to refine and pivot your idea in real-time.
- **📊 Idea Scoring**: Data-driven feasibility, complexity, and monetization scores for every concept.
- **⚖️ Idea Comparison**: Compare multiple product concepts side-by-side to find the winning MVP.
- **🎤 VC Pitch Deck**: Instant generation of professional investor pitches and elevator statements.

---

## 🛠️ The Tech Stack

### Frontend (The "Nexus" Interface)
- **Framework**: React 19 (Vite)
- **Styling**: Tailwind CSS with a Glassmorphic Dark Theme
- **Icons**: Lucide React
- **Persistence**: Hybrid Storage (LocalStorage + Future MongoDB Integration)

### Backend (The "Core" Engine)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Intelligence**: Google Gemini AI (gemini-2.5-flash)
- **Security**: JWT-based Authentication (Planned)

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18.x or higher)
- **npm** (v9.x or higher)
- **Google Gemini API Key** ([Get it here](https://aistudio.google.com/app/apikey))

### 1. Repository Setup
```bash
git clone https://github.com/AliRaza7x/Ideaforge.AI.git
cd ai-product-studio
```

### 2. Backend Configuration
Navigate to the `backend` directory and install dependencies:
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
# MONGODB_URI=mongodb://localhost:27017/ideaforge (Optional)
```
Start the engine:
```bash
npm run dev
```

### 3. Frontend Configuration
In a new terminal, navigate to the `frontend` directory:
```bash
cd frontend
npm install
npm run dev
```
The interface will be live at `http://localhost:5173`.

---

## 📐 Architecture Overview

```mermaid
graph LR
    A[Frontend React] -->|Requests| B[Express API]
    B -->|Prompting| C[Gemini AI]
    C -->|JSON Architecture| B
    B -->|Processed Data| A
    A -->|Persistence| D[LocalStorage / DB]
```

---

## 🛠️ Development Roadmap

- [x] Initial UI/UX Design & Landing Page
- [x] Core Idea Synthesis (Gemini Integration)
- [x] Real-time Project Refinement Chat
- [x] Idea Comparison Engine
- [ ] **Next Up**: MongoDB Integration for cross-device syncing
- [ ] **Next Up**: PDF Export for Pitch Decks and Roadmaps
- [ ] **Next Up**: Collaborative Workspaces

---

## 📄 License
This project is licensed under the MIT License.

## 🤝 Contributing
Contributions are welcome! If you have an idea to make IdeaForge even more powerful, feel free to open a PR.

---
Built with ❤️ by the **IdeaForge Team**
