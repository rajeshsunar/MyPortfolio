# Design

First job: a recruiter sees in one screen who Rajesh is, what the work is about and what kind of job is wanted. Evidence comes before effects.

Minimal and quiet, with one character: a person who stands in the hero, falls past the timeline and lands at the contact form. Everything else stays out of the way.

## Color
Three colors: ink, white and one blue. Values are light / dark.
| Token | Value | Role |
|---|---|---|
| `--bg` | #f4f4f3 / #131313 | Page |
| `--field` | #e3e3e1 / #232323 | Picture grounds, markers |
| `--text` | #141414 / #f4f4f3 | Text, main button |
| `--soft` | #5c5c5a / #a9a9a6 | Secondary text |
| `--k` `--w` | ink and white blocks, swapped in dark | Blocks |
| `--acc` | #1f3fe0 / #6480ff | One part of each block picture, focus, timeline |
| `--blue` | #1f3fe0 | Contact section only. White text on it |

Blue never colors a word inside a heading. Teal and orange belong to the figure only and never appear in the interface.

## Typography
Instrument Sans only. Headings 500 weight, tight tracking. Sizes: 15, 17, 20, 24, 34, 40 to 60, 42 to 92. Body lines stay under 65 characters.

## Spacing and shape
4px base. Sections 80 to 160px apart, content up to 1360px. Radius 6px on controls, 0 on pictures. No shadows except in the 3D scene, in the liquid's highlights and one soft shadow under the resume sheets.

## Resume
Not a section: it opens full screen from the Resume button in the menu. Exact A4 sheets of plain white paper with ink text, the same in light and dark mode: thin edge, square corners, one soft shadow. No texture, curls or clips. Real text, sized from the sheet's width. Pages split between entries, never inside one. On phones the paper stays white and the text flows at 16px. The page cursor uses its light colors over paper.

## Projects and case studies
Four projects come first and large: a picture or diagram on the grey ground at the left, and problem, my part, outcome and tools at the right. The rest stay smaller, with the filter and the blocks. A case study is a quiet reading page: section title left, text right, thin lines between. No figure, no 3D. Diagrams are boxes with arrows in ink, with blue on the last step only. Missing facts show in a dashed box that says "To be added". Never fill one with a guess.

## Skills
Five groups. Dark outline: used in a project or job. Light outline: from a course, or the basics. No percentages or bars. When a group comes into view its line draws itself and the tags land one after the other, once. Under the mouse, blue ink spreads from where it comes in, as on the hero buttons: solid for used skills, pale for basics. A tag with a small blue number is a button: it opens a short list of the projects behind that skill, each with one honest line. Tags without a number have no proof on the site and are not clickable.

## Graphic design
A section after Projects. One row per group: a large lead picture on one side; who it was for, title, one sentence, small pictures and a button on the other. Sides swap on every row and the middle stays free for the figure. Designs are always whole, in their own shape and colors, in dark mode too: square corners, a thin edge, no shadow, no mockups. A tall banner takes at most 80% of the screen height. QR codes are blurred. The work brings the color; the page around it stays ink and white.

The full view fills the screen: words at the left, every piece large at the right, Close always in reach. A click shows one piece at full size to drag and zoom. It has no figure, tools or 3D.

The sticker board is light paper in both modes, like the resume. A sticker lifts, turns a little with the hand and lands with a small press. Nothing on it moves by itself. The board leaves a lane at the right for the figure.

## Logos
Only beside work that names the organisation: Experience, the full view of a project, and design groups. Never in the hero, menu, About, Contact or resume, and never as a "trusted by" row. Each sits on a small white tile, 44px high (38px on phones), in both modes: 6px corners, a thin edge, no shadow. Wide logos are drawn lower than square ones, so they look equally strong. Never redrawn, recolored or stretched. A missing or blurry logo is left out, and the name in the text is enough.

They rest in grey. In Experience each one gets its colors when the figure and the blue line reach its entry, and loses them when he goes back up. Pointing at or tabbing into a card or design row shows the colors too. In full views, and with reduced motion, they are always in color.

## Figure
- Opening: once per visit, ink, blue and grey blocks stack up from the ground into the shape of the portrait, then flip over into the photo, like the project pictures. About a second and a half, no loading screen, and the words are there from the start. Any scroll, click, tap or key ends it. Not with reduced motion or on shared links.
- Hero: "Open to opportunities", tagline and field left, portrait in the middle, introduction and buttons right. Clear liquid follows the mouse and washes the teal photo into an orange one: side view when the mouse enters from the left, front view from the right. It ripples, bends the photo and dries up. Pointing at a button washes the whole portrait. The page cursor hides while the mouse is on the photo.
- Words: tagline letters near the mouse get bolder and step aside, words in the introduction darken.
- Fall: one figure, about a quarter of the screen high, falls through the whole page and is tied to scroll. He drops out of the hero and swings down the curved experience line. The dotted line turns blue behind him, each square turns and its branch reaches the card. After that `figure.js` looks for a clear way between text and cards, so he never covers words. Project cards lean away as he passes.
- Tools: icons from the skills list float beside his way, in ink only. He knocks them aside and they drift back; the mouse can push them too. They keep clear of text.
- Landing: small, onto an orange skateboard on a thin ground line inside Contact, with a squash and a splash of blocks. He rolls a little, follows the pointer along the line, and a click makes him jump.
- Legs and shoes on the falling poses come from the landing drawing, so the style matches.
- Section titles arrive letter by letter.
- Phone: tap the photo to wash it into the next one. The line runs down the right side, he passes behind the full-width sections, then lands.
- Reduced motion: no liquid and no fall. A click switches the photo, the line is straight and complete, and the landed figure is a still picture.

## Motion
Things move because the visitor did something: blocks rebuild, fall or get pushed; the marker slides to a link. All of it is off with reduced motion.

The cursor playground is a page of its own, linked from the footer. It is the one place that moves by itself, and it has a pause button. Elsewhere: magnetic buttons, a View label on projects, and one page cursor (Line trail by default) that the visitor can change or turn off on the playground. It runs everywhere, open projects included. The real pointer hides only when the effect replaces it, and those effects grow over links.

Behind everything sits a faint grid of dots that slides away from the pointer or a finger. It never uses blue, and panels, pictures and the playground squares cover it.

Light and dark mode change like ink: the new colors spread from the button with an uneven edge, in under a second. With reduced motion they change at once.

## Imagery
Featured projects show a real chart, screenshot or diagram. Other covers are block pictures on one grid until real screenshots replace them. Design work is always shown as the real pieces, never cropped or recolored.

## References
Studied through published write-ups, not copied: Corentin Bernadou (three-color palette, Swiss layout, sliding menu mask) and Bruno Simon (objects you can bump into).
