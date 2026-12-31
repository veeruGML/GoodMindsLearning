# Publishing GoodMindsLearning to GitHub Pages (Free 24/7 Hosting)

This folder is a **100% pure static website** (no server, no Node build step, no database needed).

## One-Time Setup (~3 minutes)
1. Create a **public** GitHub repository named `GoodMindsLearning` (or any name).
2. In PowerShell inside this folder:
   ```powershell
   cd C:\Users\veere\.gemini\antigravity\scratch\goodmindslearning-site
   git init
   git add .
   git commit -m "Launch GoodMindsLearning SSLC Portal"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/GoodMindsLearning.git
   git push -u origin main
   ```
3. On GitHub → **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → click **Save**.
4. In ~1 minute, your live portal will be at:
   `https://<YOUR-USERNAME>.github.io/GoodMindsLearning/`

## Every Time You Publish New Approved Chapters
1. Open **Quiz Studio** → approve & fact-check your questions.
2. Click **Publish to Site** → tag Subject / Chapter / Medium → **Publish Static Site** (updates `data/catalog.json` cleanly).
3. Push the update:
   ```powershell
   cd C:\Users\veere\.gemini\antigravity\scratch\goodmindslearning-site
   git add data/catalog.json
   git commit -m "Publish verified chapters"
   git push
   ```
   GitHub Pages automatically updates live within ~30–60 seconds!
