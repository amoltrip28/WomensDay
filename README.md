# HerStory AI – Interactive Women History Chat

An AI-powered storytelling platform where users interact with famous women from history through AI chat. Each historical figure has their own AI persona trained on their biography, achievements, and historical context.

🌟 **Built for International Women's Day** 🌟

![Tech Stack](https://img.shields.io/badge/React-18-blue?logo=react)
![Tech Stack](https://img.shields.io/badge/Express-4-black?logo=express)
![Tech Stack](https://img.shields.io/badge/MongoDB-8-green?logo=mongodb)
![Tech Stack](https://img.shields.io/badge/Groq-Llama_3.3-purple?logo=meta)
![Tech Stack](https://img.shields.io/badge/TailwindCSS-3-cyan?logo=tailwindcss)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| **AI Persona Chat** | Chat with historically accurate AI personas of legendary women |
| **RAG Pipeline** | Vector search retrieves factual context for every response (Groq + Llama 3.3) |
| **Interactive Timeline** | Visual timeline of key life events with expandable details |
| **Story Cards** | Achievement, challenge, and quote cards for each figure |
| **Ask a Legend** | Cross-persona knowledge — ask questions spanning all figures |
| **Gamification** | Explorer badges and daily featured legend |
| **Dark Theme** | Premium glassmorphism dark UI with animations |

### Featured Historical Figures
- 🔬 **Marie Curie** — Physicist & Chemist
- 💻 **Ada Lovelace** — Mathematician & First Programmer
- 🚀 **Kalpana Chawla** — Astronaut & Aerospace Engineer
- ⚔️ **Rani Lakshmi Bai** — Queen & Freedom Fighter
- 🧬 **Rosalind Franklin** — Chemist & X-ray Crystallographer

---

## 🏗️ Architecture

```
frontend/                 backend/
├── src/                  ├── controllers/
│   ├── components/       │   ├── chatController.js
│   │   ├── ChatInterface │   └── womenController.js
│   │   ├── Timeline      ├── models/
│   │   ├── StoryCard     │   ├── Woman.js
│   │   ├── LegendSelector│   ├── Knowledge.js
│   │   ├── AskLegend     │   └── ChatHistory.js
│   │   ├── Navbar        ├── services/
│   │   └── Badge         │   ├── openaiService.js
│   ├── pages/            │   └── vectorService.js
│   │   ├── Home          ├── routes/
│   │   ├── LegendChat    ├── middleware/
│   │   └── LegendProfile ├── seed.js
│   └── services/         └── server.js
│       └── api.js
```

### AI Response Flow
```
User Message → Embed Query → Vector Search (top 5 chunks)
    → Build Prompt (persona + context + history)
    → Groq API (Llama 3.3) → Response
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Groq API Key (free at [console.groq.com](https://console.groq.com) — falls back to mock responses)

### 1. Clone & Install

```bash
git clone <repo-url>
cd herstory-ai

# Backend
cd backend
cp .env.example .env  # Edit with your keys
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/herstory-ai
GROQ_API_KEY=gsk_your-key-here   # Free at console.groq.com
GROQ_MODEL=llama-3.3-70b-versatile
JWT_SECRET=your-secret
```

### 3. Seed Database

```bash
cd backend
npm run seed
```

### 4. Run Development Servers

```bash
# Terminal 1 — Backend
cd backend
npm run dev

# Terminal 2 — Frontend
cd frontend
npm run dev
```

Visit **http://localhost:5173**

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/women` | List all historical figures |
| GET | `/api/women/featured` | Get daily featured legend |
| GET | `/api/women/:id` | Get full profile with timeline |
| POST | `/api/chat` | Send chat message to persona |
| POST | `/api/chat/ask-legend` | Cross-persona question |
| GET | `/api/chat/history/:sessionId` | Get chat history |
| GET | `/api/health` | Health check |

### Chat Request Body
```json
{
  "womanId": "mongodb-object-id",
  "message": "Tell me about your greatest discovery",
  "chatHistory": [],
  "sessionId": "optional-session-id"
}
```

---

## 🗃️ Database Schema

### Women Collection
```javascript
{
  name, birthYear, deathYear, profession, summary,
  personalityPrompt, portrait, featured,
  timeline: [{ year, title, description }],
  quotes: [String],
  achievements: [{ title, description, year }],
  challenges: [{ title, description }],
  badges: [{ name, icon, description }]
}
```

### Knowledge Collection (RAG)
```javascript
{
  womanId: ObjectId,
  textChunk: String,
  embedding: [Number]  // 1536-dim vector
}
```

---

## 🧠 Vector Search Pipeline

1. Biography text is chunked into paragraphs
2. Each chunk is embedded using deterministic hash embeddings
3. Embeddings stored in MongoDB alongside text
4. On user query: embed query → cosine similarity search → top-K retrieval
5. Retrieved context injected into Groq Llama 3.3 prompt

> **Note:** Uses in-memory cosine similarity with deterministic embeddings. Can be swapped to Pinecone with real embeddings by replacing `vectorService.js`.

---

## 🚢 Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Vercel (Frontend)
```bash
cd frontend
npx vercel
```

### Render (Backend)
- Set build command: `npm install`
- Set start command: `node server.js`
- Add environment variables from `.env`

---

## 📝 License

MIT — Built with ❤️ for International Women's Day
