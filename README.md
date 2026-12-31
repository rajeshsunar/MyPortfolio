# Portfolio

Open it: browsers block this site if you double-click index.html, so run it through a small local server.

- With Python: run `python -m http.server` in this folder, then open http://localhost:8000
- VS Code: install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".

## Files
- `content.js`: your projects, skills, timeline, services, `hobbies` and the full resume text (`cv`). Edit this first. A project's `year` and `links` are optional
- `design.html`, `design.js`: the graphic design gallery, and the Graphic design section on the home page. Both come from `designs` in `content.js`, and the section stays hidden while that list is empty. The comment above the list shows how to add a piece
- `img/design/`: two WebP files per picture, `name.webp` (up to 1600px on the long side, never enlarged) and `name-s.webp` (800px). A video also has its `.mp4` file here
- `design-originals/`: put your original designs here. Git ignores this folder, so it is never uploaded
- `resume.js`: the full-screen resume reader behind the Resume button, built from `cv`
- `resume/Rajesh-Sunar-Resume.pdf`: the file behind "Download PDF". To change it, replace it with the same name, and update `cv` so both say the same
- `index.html`: page text, name, contact details
- `style.css`: colors, type, layout
- `app.js`: projects, menu, contact form
- `hero.js`: the liquid on the hero photo and the words that react to the mouse. `SIZE` and `STAY` at the top change how big the liquid is and how long it stays
- `figure.js`: the fall through the whole page, the experience line, the landing and the title letters. `--f` in `style.css` is his size
- `tools.js`: the floating tool icons (shapes from Simple Icons, free to use)
- `img/`: the pictures of you. To swap one, keep the same file name, size and transparent background
- `scene.js`, `shapes.js`: the 3D blocks beside the project filter
- `cursors.js`, `lab.js`: the 36 cursors and the cursor question
- `ai.js`: the AI chat, job matcher and scroll reveal
- `api/chat.js`: the AI itself. It runs on Vercel and asks Groq, using only the facts in `content.js`. The voice, the reply to unrelated questions, the models and the limit per visitor are at the top
- `package.json`: tells Vercel that the files are JS modules. There is nothing to install
- `opening.js`: the opening, where blocks stack up and flip into your photo. It plays once per visit, so open a new tab to see it again. To turn it off, remove its line from `index.html`
- `theme.js`: the light and dark mode button, and the ink that spreads from it (`INK` is its time)
- `dots.js`: the background dots (spacing, size and strength are on the first line of code)
- `fonts/`, `vendor/`: the font and the 3D library (Three.js)
- `DESIGN.md`: design rules

## AI chat
1. Make a free key at https://console.groq.com. Never put it in the code or on GitHub.
2. In Vercel: Settings, Environment Variables, add `GROQ_API_KEY`. Then deploy again, because only new deployments can read it.
3. The Ask AI section says "AI on" when it works. On your computer, or when the free limit is used up, it uses the keyword search and says "Keyword mode" or that the AI is busy.

If the AI never answers, open the project in Vercel and look under Logs for lines that start with "Groq".
