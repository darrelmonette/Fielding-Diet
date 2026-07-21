# Fielding's Diet

A simple, mobile-friendly meal & diet log. Add what Fielding eats, see it grouped
by day, and track daily calories. Everything saves right on the phone (no account,
no server) and works offline in the browser.

Built with **Vite + React**. Data is stored in the browser's `localStorage`.

---

## Run it on your computer

You need [Node.js](https://nodejs.org) (LTS version) installed. Then, in this folder:

```bash
npm install     # one time — downloads dependencies
npm run dev     # starts the app
```

Open the link it prints (usually http://localhost:5173).

### See it on your phone (same Wi-Fi)

Start the dev server so your phone can reach it:

```bash
npm run dev -- --host
```

It will print a second address like `http://192.168.x.x:5173`. Type that into the
browser on Fielding's phone (both devices on the same Wi-Fi) and you'll see the app.

---

## Put it on GitHub

Your repo already exists. From this folder, first time only:

```bash
git init
git add .
git commit -m "Initial Fielding's Diet app"
git branch -M main
git remote add origin https://github.com/darrelmonette/Fielding-Diet.git
git push -u origin main
```

Git may ask you to sign in to GitHub the first time — that's expected. After this,
future updates are just `git add .`, `git commit -m "..."`, and `git push`.

---

## Get a live link (deploy to Vercel — free)

This gives you a real `https://` link you can open on any phone, anywhere.

1. Go to [vercel.com](https://vercel.com) and sign in **with your GitHub account**.
2. Click **Add New → Project**, then **Import** the `Fielding-Diet` repo.
3. Vercel auto-detects Vite. Leave the defaults and click **Deploy**.
4. In under a minute you get a link like `https://fielding-diet.vercel.app`.
   Open it on Fielding's phone, then use the browser's **Share → Add to Home
   Screen** so it gets an app icon.

Every time you `git push` after that, Vercel redeploys automatically. No extra steps.

---

## Where things live

| File | What it is |
|------|------------|
| `src/App.jsx` | The whole app — the form and the list of entries |
| `src/App.css` | All the styling / mobile layout |
| `src/index.css` | Base colors and fonts (the theme) |
| `index.html` | Page shell, title, mobile viewport settings |
| `public/` | App icon and home-screen manifest |

## Ideas for next versions

- Edit an entry (not just add/delete)
- A specific plan or foods list to check against
- Photos of meals
- Sync across devices (add a free Supabase backend) so you can log from your phone too
- Weekly summary / totals

Just ask Claude to add any of these.
