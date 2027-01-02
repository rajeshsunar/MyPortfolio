# Rajesh Sunar, portfolio

Live at https://myportfolio-hazel-two-94.vercel.app/. Plain HTML, CSS and JavaScript modules: no framework, no build step.

Open it: browsers block this site if you double-click index.html, so run it through a small local server.

- With Python: run `python -m http.server` in this folder, then open http://localhost:8000
- VS Code: install the "Live Server" extension, right-click `index.html`, choose "Open with Live Server".

## Files
- `content.js`: your projects, skills, timeline, services, `hobbies` and the full resume text (`cv`). Edit this first. The comments above each list explain it. `featured: true` puts a project in the large list, `draft: true` marks one that still has gaps
- `cases.js`, `case-study.html`, `case-study.js`: the case studies, opened as `case-study.html?p=the-project-id`. A `todo` list shows as a clearly marked gap. To finish one, replace each `todo` with `text`, `list`, `rows` or `table`, remove `draft: true` in `content.js`, give it a `cover`, and add its address to `sitemap.xml`
- `img/work/`: project pictures (WebP, up to 1300px wide)
- `playground.html`: the 36 cursor experiments. The cursor chosen there is used on every page
- `menu.js`: the menu button on small screens
- `design.js`: the Graphic design section, its full view with zoom, and the sticker board. The work itself is `designs` in `content.js`, see "Graphic design" below. The sticker names and places are the list at the top of `design.js`
- `logos.js`: draws the logo tiles. `img/logos/` has the files, see "Logos" below
- `design.html`: only forwards an old address to the section
- `img/design/`: two WebP files per picture, `name.webp` (up to 2000px on the long side, never enlarged) and `name-s.webp` (up to 900px), and the stickers. People are blurred until they agree to be shown; the sharp files, the reel and the Humla story wait in `design-originals/waiting-for-permission/` and `D:\portfolio-backup`, which never go online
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
- `cursors.js`, `lab.js`: the 36 cursors, their demos and the page cursor
- `ai.js`: the AI chat, job matcher and scroll reveal
- `answers.js`: the built-in answers and the skill list with the match score. Used when the AI is off or busy
- `api/chat.js`: the AI itself. It runs on Vercel and asks Groq, using only the facts in `content.js`. The voice, the reply to unrelated questions, the models and the limit per visitor are at the top
- `package.json`: tells Vercel that the files are JS modules. There is nothing to install
- `opening.js`: the opening, where blocks stack up and flip into your photo. It plays once per visit, so open a new tab to see it again. To turn it off, remove its line from `index.html`
- `theme.js`: the light and dark mode button, and the ink that spreads from it (`INK` is its time)
- `dots.js`: the background dots (spacing, size and strength are on the first line of code)
- `fonts/`, `vendor/`: the font and the 3D library (Three.js)
- `DESIGN.md`: design rules
- `404.html`, `robots.txt`, `sitemap.xml`: for wrong links and search engines
- `.vercelignore`: files that stay off the live site

## Graphic design
`designs` in `content.js` has four groups, and each group has `pieces`. The first piece is the large picture.
- Add a piece: blur any QR code, save `img/design/name.webp` and `img/design/name-s.webp`, then add a line to `pieces` with `file: 'name'`, the `size` of the large file, a `type` (the caption) and an `alt` text that says what the picture shows.
- Hide a piece: add `hidden: true` to its line. It disappears from the page, the full view and the AI. Its files stay in `img/design/`, so delete them too if nobody should be able to open them.
- Replace a piece: save the new pictures under the same two names and update `size` and `alt`.
- A group opens with its own link, for example `#design-maakre`.

## Proof behind a skill
`proof` in `content.js` links a skill to projects and design groups. A skill with proof gets a small number and opens a list. Write the name exactly as in `skills`, then `[id, 'what it shows']` for each. Remove the line and the skill is a plain tag again.

## Search engines
- Title, description and the facts about me for Google (the `ld+json` line) are at the top of `index.html`.
- `sitemap.xml` lists the pages. Add a line for a new case study, and change `lastmod` after a big update. The `<noscript>` list in `index.html` needs the new link too.
- If the web address changes, replace it in `index.html`, `case-study.html`, `playground.html`, `design.html`, `robots.txt` and `sitemap.xml`.

## Logos
`orgs` in `content.js` is the list of logos. Timeline entries, projects and design groups point to it with `org: ['id']`, at most two each.
- Add a logo: trim the empty space around it and save it in `img/logos/` as WebP with a transparent background, about 400px on the long side (at least 220px wide for a wide logo, or it looks blurry). An SVG is fine too, without scripts or outside links in it. Then add a line to `orgs` with `id`, `name`, `logo`, `width` and `height`.
- Change a logo: replace the file and update `width` and `height`.
- Remove a logo: delete its line in `orgs`. The name in the text stays, and no empty tile is left.
- `url` is optional. With it, the logo links to the website, in the full views only.

## AI chat
1. Make a free key at https://console.groq.com. Never put it in the code or on GitHub.
2. In Vercel: Settings, Environment Variables, add `GROQ_API_KEY`. Then deploy again, because only new deployments can read it.
3. The Ask AI section says "AI on" when it works. On your computer, or when the free limit is used up, it uses the built-in answers and says "Basic mode, no AI" or that the AI is busy.

The chat sends one question at a time and nothing said before. The site keeps no conversations. Logs hold only the model name and a status code.

Limits:
- `api/chat.js` allows 10 questions per visitor per hour. This is only a backup: it is counted in memory, lost on a restart and not shared between server copies.
- The real limit is one Vercel Firewall rule. In the project: Firewall, Configure, New Rule. If Request Path equals `/api/chat` and Method equals `POST`, then Rate Limit, Fixed Window, 600 seconds, 8 requests, key IP Address, action Too Many Requests (429). Review changes, then Publish.

If the AI never answers, open the project in Vercel and look under Logs for lines that start with "Groq".
