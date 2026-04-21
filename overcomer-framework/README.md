# The Overcomer Story Framework

A guided pre-production intake tool for cinematography clients — 5 phases, 20 questions.

---

## Deploy to Netlify (2 options)

### Option A — Netlify Drop (fastest, no account needed)
1. Run `npm install && npm run build` in this folder
2. Drag the generated `dist/` folder to **https://app.netlify.com/drop**
3. Done — you'll get a live URL instantly

### Option B — Connect via GitHub (recommended for updates)
1. Push this folder to a GitHub repo
2. Go to **https://app.netlify.com** → "Add new site" → "Import an existing project"
3. Connect your GitHub repo
4. Netlify auto-detects the settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy** — your site will be live in ~60 seconds

---

## Run Locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

---

## Project Structure

```
overcomer-framework/
├── index.html          # App entry point
├── netlify.toml        # Netlify build config
├── package.json        # Dependencies
├── vite.config.js      # Vite config
└── src/
    ├── main.jsx        # React root
    └── App.jsx         # Full framework app
```
