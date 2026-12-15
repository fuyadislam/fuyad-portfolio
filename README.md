# Fuyad Islam | Portfolio

My personal portfolio as an animated comic book, with a short 3D intro set over Dublin at night.

![Cover page of the portfolio](docs/cover.jpg)

**Live site:** https://fuyadislam.github.io/fuyad-portfolio/

## What it does

- **Intro film.** A skippable 3D scene: a masked comic version of me walks across Dublin rooftops in the rain, swings over the Liffey past the Custom House and the Ha'penny Bridge, lands on the Spire and takes the mask off. Then the portfolio opens.
- **Comic pages.** Five pages (Cover, Origin, Projects, Skills, Contact). Each one swings in in 3D over its own city background: sunset, blue rain, red rain, green rain and an upside-down skyline.
- **The avatar.** My character swings in on a cable and lands on top of a panel, then stands or waves. Click it and it glitch-teleports somewhere else. Before landing, it checks that the spot is empty so it never covers text.
- **Projects.** One clear slide per project: what it does, how it works, results, what it is built with, and links to the code.
- **Sound.** All sound effects are made in the browser with the Web Audio API, with no audio files. There is also an optional beat, and you can mute everything from the top bar.

![Intro film landing on the Spire](docs/intro.jpg)

## Controls

| Key or action | What happens |
| --- | --- |
| Left and right arrows | Change page. On Projects they move between projects first. |
| Scroll wheel or swipe | Change page |
| Esc | Skip the intro |
| Click the avatar | Teleport it to another panel |
| Music and speaker buttons | Turn the beat and the sound effects on or off |

![Projects page](docs/projects.jpg)

## Run it locally

The site is plain HTML, CSS and JavaScript with no build step. Clone it and open `index.html` in a browser:

```bash
git clone https://github.com/fuyadislam/fuyad-portfolio.git
cd fuyad-portfolio
open index.html
```

On Windows use `start index.html` instead of `open`.

The 3D intro loads three.js r128 from cdnjs, and the fonts come from Google Fonts, so the page needs an internet connection for those. If three.js does not load, a flat 2D version of the intro plays instead.

## Files

| File | What is in it |
| --- | --- |
| `index.html` | Page structure and the SVG drawings of the avatar (poses, mask, head) |
| `css/style.css` | All styling, comic effects and animations |
| `js/app.js` | Page flipping, project slides, avatar behaviour, city backgrounds, sound, and the 2D and 3D intros |
| `docs/` | Screenshots for this README |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Built with

HTML, CSS, JavaScript, SVG, Canvas, Web Audio API and three.js. Everything is drawn in code: there are no image or audio files in the site itself.

## Limits

- Sound only starts after the first click or key press, because browsers block audio before that.
- The 3D intro needs WebGL. Very old phones may run it slowly.
- People who have reduced motion turned on in their system settings get no intro and no animations.

## Contact

- LinkedIn: https://www.linkedin.com/in/fuyadislam/
- GitHub: https://github.com/fuyadislam
