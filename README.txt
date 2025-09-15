
KPL Fantasy Hub — Prototype
--------------------------

Files in this folder:
- index.html, article-1.html, article-2.html, article-3.html, about.html
- style.css, comments.js
- placeholder-*.jpg (images)

How to test locally (recommended):
1. Unzip the folder and open a terminal in the folder.
2. Run a simple static server:
   - If you have Python 3 installed: `python -m http.server 8000`
   - Then open: http://localhost:8000 in your browser.
3. Click an article and try the comment form. Comments are stored in your browser (localStorage).

Quick deploy options:
- GitHub Pages: create a new repo, push the files to main branch, enable Pages (main branch / root) — site appears at https://<your-user>.github.io/<repo> or user.github.io for repo named username.github.io
- Netlify (drop-in): you can drag-and-drop the folder in Netlify's "Sites" > "New site from drag & drop" on their dashboard.
- Vercel: quick deploy with their dashboard (drag and drop or `vercel` CLI).

Next steps I can help with:
- Turn this into a ready-made GitHub Pages repository and walk you through publishing.
- Create a WordPress starter (theme + required plugins) instead of a static site.
- Customize layout, colors, add a "leaderboard" or "fixtures" widget.
