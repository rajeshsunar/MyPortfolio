# Portfolio

Open it: browsers block this site if you double-click index.html, so run it through a small local server.

- With Python: run `python -m http.server` in this folder, then open http://localhost:8000
- VS Code: install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".

## Files
- `content.js`: your projects, skills, timeline, services, `hobbies` and the full resume text (`cv`). Edit this first. A project's `year` and `links` are optional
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
- `theme.js`: the light and dark mode button
- `dots.js`: the background dots (spacing, size and strength are on the first line of code)
- `fonts/`, `vendor/`: the font and the 3D library (Three.js)
- `DESIGN.md`: design rules
