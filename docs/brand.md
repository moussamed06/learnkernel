# LearnKernel brand

**Name:** LearnKernel, one word, capital L and K. Don't add ".dev" to the logo until the domain is bought.
**Tagline:** Get to the core of programming.
**Idea:** every window is something you can build.

## Logo: two cursors

The cursor you type with and the cursor you click with, side by side. Together they make a K. Files are in `assets/logo/`:

| File | Use |
|---|---|
| `logo-on-light`, `logo-on-dark`, `logo-on-blue`, `logo-on-color` (SVG) | Symbol and name together. `on-color` is for red, yellow, green and pink |
| `symbol-on-…` (SVG) | Symbol alone, below 120 px wide |
| `icon.svg`, `icon-32.png`, `icon-512.png` | Browser and app icon, always on a white tile |
| `favicon.ico` (site root) | The same icon for older browsers. If the icon changes, raise the `?v=` number in `tools/lib.mjs`, or people keep the old one |
| `icon-square.svg`, `apple-touch-icon.png` | Social avatars, iPhone home screen |

- The name is converted to outlines, so the files need no font.
- Keep clear space as wide as the text cursor on every side.
- The text cursor may blink on hover. Nothing else about the logo moves.
- No gradients, glows, outlines, stretching or tilting.

## Other people's logos

Language logos are in `assets/lang/`, from [Devicon](https://github.com/devicons/devicon) (MIT licence for the files, trademarks stay with their owners).

- Always on a white tile, next to the written name, and never recolored, not even in Calm.
- LangChain isn't in Devicon, so its chain symbol is our own.
- SQL and Assembly have no official logo, so those two symbols are our own.

## Color

Values are in `assets/css/tokens.css`. Paper and ink, plus five flat colors used in large blocks: blue, red, yellow, green and pink.

- Text is white on blue and ink on every other color.
- One color fills a whole section. Don't mix two as a gradient.
- Buttons are blue. Learn is blue, Later is yellow, Skip is red, and the word is always written out.

## Dark, and calm

Two switches in the menu, "Dark" and "Calm". They work alone or together, and the browser remembers them. Everyone starts in dark, with color.

- **Dark:** ink page, dark windows, grey outlines. Colour stays in title bars, labels and buttons.
- **Calm:** the page, title bars, labels and buttons are ink, paper and greys, and the logo is one color. Only the pictures inside the windows keep their colors.
- Use the role names in `tokens.css` (`--bg`, `--surface`, `--text`, `--edge`, `--hair`, `--quiet`, `--focus`). Use `--ink` and `--paper` only where the color must never change, such as text on a yellow label.

## Type

Archivo for everything, at weight 850 and slightly wide for headlines. Geist Mono for code only. Both are in `assets/fonts/` under the SIL Open Font License.

## Windows

The one shape we repeat: an ink outline, a colored title bar with three dots, and something real inside. A window always shows a thing a learner could build, or opens to tell them more. Page sections are windows too, stacked on each other. Shadows are solid ink, never soft.

The 17 field pictures are in `tools/windows.mjs`.

## The map

The first thing visitors see: five fields drawn as transit lines that all pass through the core. It is in `tools/map.mjs`. A line has the same color as its field's window. The map is a picture, so it keeps its colors in dark and in calm.

While the lines draw, the headline decodes: code characters in the five colors settle into the words. On the homepage, section titles do the same once, in the text color. Both stay still for people who turn motion off. It is in `assets/js/decode.js`.

Field pages draw their roadmap the same way: one thick line in the field's color, a stop for every part, topics on the branches. Branch colors mean the advice: blue learn, yellow later, red skip.

## Rings

Rings are the progress system, taken from operating system protection rings. Learners move inward.

| Ring | Name | Meaning | Color |
|---|---|---|---|
| 3 | Explore | Is this field for you? | Red |
| 2 | Basics | First language and tools | Blue |
| 1 | Build | Frameworks and real projects | Pink |
| 0 | Kernel | Job-ready, using AI well | Green |

## Voice

Short, honest, a little dry. "You don't need this yet" beats "an advanced topic for later study."
