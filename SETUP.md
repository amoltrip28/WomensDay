# 🚀 Complete Setup Guide – HerStory AI

Follow this guide step-by-step to get HerStory AI running on your machine.

---

## 📋 Prerequisites

Before starting, make sure you have the following installed:

| Tool | Version | Download |
|------|---------|----------|
| **Node.js** | 18+ | [nodejs.org/en/download](https://nodejs.org/en/download) |
| **npm** | 9+ | Comes with Node.js |
| **MongoDB** | 6+ | [See MongoDB Setup below](#step-1-mongodb-setup) |
| **Git** | Any | [git-scm.com](https://git-scm.com/) |

To verify your installations:
```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
git --version     # Should show git version 2.x.x
```

---

## Step 1: MongoDB Setup

You have two options — **local MongoDB** or **MongoDB Atlas** (cloud, free).

### Option A: MongoDB Atlas (Recommended — Free Cloud)

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and click **"Try Free"**
2. Create an account (Google sign-in works)
3. Choose the **FREE Shared Cluster** (M0 Sandbox — always free)
4. Select a cloud provider and region closest to you
5. Click **"Create Deployment"**

**Get your connection string:**

6. Once the cluster is created, click **"Connect"**
7. Choose **"Connect your application"**
8. Select **Driver: Node.js**, **Version: 6.0 or later**
9. Copy the connection string — it looks like:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
10. Replace `<password>` with your actual database password
11. Add your database name at the end:
    ```
    mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/herstory-ai?retryWrites=true&w=majority
    ```

**Allow network access:**

12. Go to **Network Access** in the left sidebar
13. Click **"Add IP Address"**
14. Click **"Allow Access from Anywhere"** (for development) or add your specific IP
15. Click **"Confirm"**

### Option B: Local MongoDB

1. Download MongoDB Community Server from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. Install with default settings
3. MongoDB will run automatically on `mongodb://localhost:27017`
4. Your connection string will be:
   ```
   mongodb://localhost:27017/herstory-ai
   ```

---

## Step 2: Get Groq API Key (Free)

Groq provides **free** access to Meta's Llama AI models with very fast inference.

1. Go to [console.groq.com](https://console.groq.com)
2. Click **"Sign Up"** — you can use Google, GitHub, or email
3. After signing in, go to **"API Keys"** from the left sidebar
4. Click **"Create API Key"**
5. Give it a name like `herstory-ai`
6. Click **"Submit"**
7. **Copy the API key immediately** — it starts with `gsk_` and looks like:
   ```
   gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
   > ⚠️ You won't be able to see this key again after closing the dialog!

**Free tier limits:**
- 30 requests per minute
- 14,400 requests per day
- More than enough for development and personal use

---

## Step 3: Clone the Repository

```bash
git clone https://github.com/pranjalkhare2004/HerStory-AI-Interactive-Women-History-Chat.git
cd HerStory-AI-Interactive-Women-History-Chat
```

---

## Step 4: Backend Setup

### 4.1 Install Dependencies

```bash
cd backend
npm install
```

### 4.2 Create Environment File

```bash
# Windows (Command Prompt)
copy .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env

# macOS/Linux
cp .env.example .env
```

### 4.3 Edit the `.env` File

Open `backend/.env` in any text editor and fill in your values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/herstory-ai?retryWrites=true&w=majority
GROQ_API_KEY=gsk_your_actual_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile
JWT_SECRET=any-random-string-for-security-123
NODE_ENV=development
```

| Variable | Where to get it |
|----------|----------------|
| `MONGODB_URI` | From Step 1 (Atlas connection string or `mongodb://localhost:27017/herstory-ai`) |
| `GROQ_API_KEY` | From Step 2 (starts with `gsk_`) |
| `GROQ_MODEL` | Keep as `llama-3.3-70b-versatile` (free tier) |
| `JWT_SECRET` | Any random string — used for authentication tokens |

### 4.4 Seed the Database

This populates the database with 5 historical women and their knowledge:

```bash
npm run seed
```

You should see:
```
✅ Connected to MongoDB
🧹 Cleared existing data
👩 Seeded 5 historical figures
  📚 Marie Curie: 10 knowledge chunks
  📚 Ada Lovelace: 10 knowledge chunks
  📚 Kalpana Chawla: 10 knowledge chunks
  📚 Rani Lakshmi Bai: 10 knowledge chunks
  📚 Rosalind Franklin: 10 knowledge chunks

✨ Seeding complete! 5 women, 50 knowledge chunks
```

### 4.5 Start the Backend Server

```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB
🚀 HerStory AI server running on port 5000
```

> Keep this terminal open and running!

---

## Step 5: Frontend Setup

Open a **new terminal window** (keep the backend running):

### 5.1 Install Dependencies

```bash
cd frontend
npm install
```

### 5.2 Start the Development Server

```bash
npm run dev
```

You should see:
```
VITE v6.x.x ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

---

## Step 6: Open the App! 🎉

1. Open your browser and go to: **http://localhost:5173**
2. You should see the HerStory AI landing page with 5 historical figures
3. Click on any figure to start chatting!

---

## 🧪 Verify Everything Works

### Test the Backend API

Open a new terminal and run:

```bash
# List all women
curl http://localhost:5000/api/women

# Health check
curl http://localhost:5000/api/health
```

### Test the Chat

1. Go to http://localhost:5173
2. Click **"Chat"** on any historical figure's card
3. Type a message like: "Tell me about your greatest achievement"
4. The AI should respond in character as that historical figure

### Test Ask a Legend

1. Scroll down on the home page to the **"Ask a Legend"** section
2. Type: "How did women contribute to science?"
3. The AI should respond using knowledge from multiple historical figures

---

## 🔧 Troubleshooting

### "Cannot connect to MongoDB"
- **Atlas:** Check that your IP is whitelisted in Network Access
- **Atlas:** Verify username/password in the connection string
- **Local:** Make sure MongoDB service is running (`mongod`)

### "Groq API error" or Mock Responses
- Verify your `GROQ_API_KEY` in `.env` is correct (starts with `gsk_`)
- Check you haven't exceeded the free rate limit (30 req/min)
- The app will fall back to mock responses automatically if the key is invalid

### "Port already in use"
```bash
# Change the backend port in .env
PORT=5001

# Or kill the process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9
```

### Frontend shows no data
- Make sure the backend is running on port 5000
- Make sure you ran `npm run seed` to populate the database
- Check browser console (F12) for errors

---

## 📱 Running Both Servers Together

For convenience, you can use two terminal windows side by side:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
```

---

## 🚢 Production Build

To create an optimized production build of the frontend:

```bash
cd frontend
npm run build
```

The output will be in `frontend/dist/` — ready to deploy to Vercel, Netlify, or any static hosting.

---

## 📌 Quick Reference

| What | Command |
|------|---------|
| Install backend deps | `cd backend && npm install` |
| Install frontend deps | `cd frontend && npm install` |
| Seed database | `cd backend && npm run seed` |
| Start backend | `cd backend && npm run dev` |
| Start frontend | `cd frontend && npm run dev` |
| Build frontend | `cd frontend && npm run build` |
| App URL | http://localhost:5173 |
| API URL | http://localhost:5000/api |

---

**Happy chatting with legends! ✨**
