# Deploy to Vercel — AVI Opportunity Tracker

## Option A: Vercel CLI (fastest)

```bash
npm install -g vercel
cd avi-tracker
vercel          # follow prompts — link to your Vercel account
vercel --prod   # deploy to production URL
```

Your live URL will be something like: `https://avi-tracker-yourname.vercel.app`

## Option B: GitHub + Vercel (recommended for teams)

1. Push this folder to a GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "AVI Opportunity Tracker v1"
   git remote add origin https://github.com/YOUR_ORG/avi-tracker.git
   git push -u origin main
   ```

2. Go to vercel.com → New Project → Import from GitHub
3. Select your repo — Vercel auto-detects Vite, no config needed
4. Click Deploy

Every `git push` after that auto-deploys.

## Option C: Drag & drop (no account needed for quick test)

1. Run `npm run build` — produces a `dist/` folder
2. Go to vercel.com → drag the `dist/` folder onto the dashboard
3. Instant live URL

## Environment variables (none needed for v1)
This build is fully static — all data is bundled. When you connect
a real backend (Supabase), add:
  VITE_SUPABASE_URL=...
  VITE_SUPABASE_ANON_KEY=...

## Custom domain
In Vercel dashboard → your project → Settings → Domains
→ Add `tracker.autovalve.com` or similar → update DNS CNAME.
