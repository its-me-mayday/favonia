<div align="center">

<a href="https://mayday-gaming.github.io/favonia/"><img src="docs/cover.jpg" alt="Comic cover: Favonia flies over Vieste with canvas and wooden wings. Title: Vento contrario" width="860"></a>

# Favonia

**A comic-book flying action game set in Capitanata and on the Gargano.**

[![Play in your browser](https://img.shields.io/badge/▶_play-in_your_browser-e0702e?style=for-the-badge)](https://mayday-gaming.github.io/favonia/)

![version: 0.1.0](https://img.shields.io/badge/version-0.1.0-3f8f88) ![platform: desktop browser](https://img.shields.io/badge/platform-desktop_browser-555) ![language: Italian](https://img.shields.io/badge/language-Italian-555)

</div>

Cristalda mends boats in Vieste. When somebody steals the wind she becomes **Favonia**, named after the warm wind of Foggia, and flies on canvas and wooden wings built on her grandfather's *trabucco*.

Every chapter is a comic book (*albo*): you play through the panels, page after page, across the real landscapes and folklore of northern Apulia.

## Features

- Four comic-book chapters, played in order, with progress saved in the browser at every stage
- Hand-inked look: line art, halftones, lettering and panels, all drawn in Canvas 2D
- Spirits from local folklore, and a boss at the end of every chapter
- A workshop on the trabucco to build and tune your wings
- Generated music and sound effects

## How to play

1. **Vento contrario**: the Tavoliere, the salt pans, Vieste and the sea caves
2. **La foresta senza fiato**: the Foresta Umbra
3. **La notte delle fiammelle**: Foggia, the hypogea and Lucera
4. **Il respiro di Diomede**: the Tremiti islands

Against the bosses: hit the three red wheels with the net, then finish with three *Favugnate*.

## Controls

| Key | Action |
| --- | --- |
| `WASD` or arrows | Fly |
| Left click | Throw the net towards the mouse |
| `J` | Throw the net with auto-aim |
| `Space` (hold and release) | Favugnata |
| `Shift` | Dash |
| `P` or `Esc` | Pause |
| `M` | Audio |

## Run it locally

It is plain HTML, CSS and JavaScript: no dependencies and no build step.

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Built with

- HTML, CSS and JavaScript, no dependencies
- Canvas 2D for every drawing, Web Audio for every sound

## Project layout

| File | Contents |
| --- | --- |
| `js/base.js` | Canvas, constants, helpers |
| `js/art.js` | Line work, halftones, lettering, characters |
| `js/data.js` | Chapter 1 data, workshop, audio, state |
| `js/land.js` | Capitanata |
| `js/scene.js` | Backgrounds, rendering, interface |
| `js/panels.js` | Comic panels |
| `js/levels.js` | Chapters 2, 3 and 4 |
| `js/spirits.js` | Spirits from local folklore |
| `js/play.js` | Controls and game logic |
| `js/main.js` | Start-up and menus |

## Changelog and authors

- What changed in each version: [CHANGELOG.md](CHANGELOG.md)
- Who made what, and the work by others it uses: [AUTHORS.md](AUTHORS.md)

---

<div align="center">

<sub>Part of <a href="https://mayday-gaming.github.io/"><b>Mayday Gaming</b></a>, hand-made games that run in the browser · made by <a href="https://github.com/its-me-mayday">Luca Maggio</a></sub>

</div>
