# Personal Academic Website

Personal website of **Md Fayaz Bin Hossen** — PhD student, Vision Lab, Old Dominion University.

Static site (plain HTML/CSS/JS, no build step) designed for **GitHub Pages**.

## Structure

- `index.html` — the whole site (about, research, publications, projects, contact)
- `css/style.css` — styling
- `js/main.js` — renders the publication list from `publications.json`
- `publications.json` — publication data shown on the site
- `scripts/update_publications.py` — pulls fresh data from Google Scholar
- `.github/workflows/update-scholar.yml` — runs the script every Monday and commits changes

## Deploy to GitHub Pages

1. Create a repository named `fayaz1123.github.io` on GitHub.
2. Push this folder to its `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/fayaz1123/fayaz1123.github.io.git
   git push -u origin main
   ```

3. The site goes live at **https://fayaz1123.github.io** within a minute or two
   (Settings → Pages should show "Deploy from a branch: main" — this is the default
   for `*.github.io` repos).

## Automatic Google Scholar updates

The included GitHub Action refreshes `publications.json` weekly using the
[`scholarly`](https://pypi.org/project/scholarly/) package. You can also trigger it
manually from the repo's **Actions** tab ("Update publications from Google Scholar" →
"Run workflow"). If Google Scholar rate-limits the runner, the action simply fails
quietly and the previous list stays in place.

To update by hand instead:

```bash
pip install scholarly
python scripts/update_publications.py
```
