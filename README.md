# Naman Gupta — Portfolio (Alreadyedited)

A free, one-page portfolio site. Host it on **GitHub Pages** (100% free, public link for anyone).

## Files
- `index.html` — the page
- `styles.css` — styling (CSS variables at top: `--accent`, `--bg`, …)
- `script.js` — mobile menu, scroll reveal, animated counters & skill bars
- `.nojekyll` — tells GitHub Pages to serve the files as-is

## How to publish on GitHub Pages (free, ~5 min)

### Option A — `username.github.io` (recommended)
1. Create a free account at https://github.com
2. Click **New repository** → name it exactly `YOUR_USERNAME.github.io` (replace `YOUR_USERNAME` with your actual GitHub username) → choose **Public** → **Create repository**
3. On the repo page click **uploading an existing file**
4. Drag and drop `index.html`, `styles.css`, `script.js`, and `.nojekyll` from this `portfolio/` folder
5. Click **Commit changes**
6. Wait ~1 minute → your site is live at `https://YOUR_USERNAME.github.io`

### Option B — any static host (Netlify, Vercel, Cloudflare Pages)
All have free tiers. Upload the same files and they give you a public link.

## Adding your photo
Replace the dashed placeholder box in the Story section:
1. Put your photo in this folder as `photo.jpg`
2. In `index.html`, replace the `<div class="story-photo" id="photo-slot">…</div>` block with:
   ```html
   <div class="story-photo"><img src="photo.jpg" alt="Naman Gupta" style="width:100%;height:100%;object-fit:cover;border-radius:16px;"></div>
   ```
3. Re-upload the files to GitHub Pages.

## Editing
- **Text** lives in `index.html` (easy to edit).
- **Colors/fonts** live in `styles.css` — CSS variables at the top.
- **Stats numbers** are in the hero (`data-count` attributes).
- **Skills** are in the Skills section (percentages in `data-width`).
- **Testimonials** are in the testimonials section — edit or add cards.

## Local preview
```bash
python3 -m http.server 5173 --directory portfolio
```
Then open http://localhost:5173
