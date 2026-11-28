# Vercel Deployment Guide for MetroAI (KMRL)

This guide walks you through deploying **MetroAI** (FastAPI Python backend + React Vite frontend) to **Vercel** with zero configuration required.

---

## 🚀 Quick Deployment (3 Steps via GitHub)

### Step 1: Push your project to GitHub
If you haven't already initialized a Git repository, run:

```bash
git init
git add .
git commit -m "Configure MetroAI for Vercel deployment"
git branch -M main
git remote add origin https://github.com/<your-username>/metroAI.git
git push -u origin main
```

*(Or simply upload the repository to GitHub via the GitHub web interface).*

---

### Step 2: Import into Vercel
1. Log in to your [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** ➔ **"Project"**.
3. Select your GitHub repository (`metroAI`) and click **"Import"**.

---

### Step 3: Verify Settings and Deploy
Vercel will automatically read [`vercel.json`](file:///c:/Users/madhu/Downloads/metroAI/vercel.json):
* **Framework Preset**: Leave as *Other* or *Vite*
* **Root Directory**: `./` (Default root)
* **Build Command**: `cd frontend && npm install && npm run build` (Pre-configured in `vercel.json`)
* **Output Directory**: `frontend/dist` (Pre-configured in `vercel.json`)

Click **"Deploy"**!

Within ~60 seconds, your site will be live at:
`https://your-project-name.vercel.app`

---

## 📁 How Vercel Runs MetroAI

```
metroAI/
├── vercel.json                 # Directs API calls to Python & UI to React CDN
├── package.json                # Root package for Vercel build script
├── requirements.txt            # Python dependencies for Vercel serverless
├── api/
│   ├── index.py                # Python FastAPI serverless entrypoint
│   └── requirements.txt        # Serverless Python requirements
├── backend/                    # Python FastAPI application
│   ├── main.py                 # API routes & business logic
│   ├── database.py             # SQLite handler (with /tmp auto-copy)
│   └── metro_ai.db             # Pre-seeded database
└── frontend/                   # React 18 + Vite frontend
    ├── dist/                   # Production compiled assets
    └── src/                    # Source code
```

* **Frontend**: Vercel compiles React and serves it through its Global Edge Network.
* **Backend**: Vercel deploys `api/index.py` as a Serverless Python Function on AWS Lambda.
* **Database**: `database.py` automatically copies `metro_ai.db` to `/tmp` on serverless startup, ensuring full read/write functionality (user registration, login, document uploads).

---

## 💻 Alternative: Deploy via Vercel CLI (Command Line)

If you have Node.js installed, open terminal in the project directory:

```bash
# 1. Install or run Vercel CLI
npx vercel

# Follow the interactive prompts:
# ? Set up and deploy? [Y]
# ? Which scope do you want to deploy to? (Select your account)
# ? Link to existing project? [N]
# ? What's your project's name? metro-ai
# ? In which directory is your code located? ./
```

For production deployment:
```bash
npx vercel --prod
```
