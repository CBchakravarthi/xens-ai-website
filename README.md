# Xens.ai website

Public marketing site for **Xens.ai** — Sensei, an AI teacher, and its flagship project: an interactive virtual reality martial arts game set in a social virtual dojo.

This repository is a static preview meant to be hosted from the repository root. It does not add a `CNAME` file, and it does not point the live `xens.ai` domain anywhere.

The full brand write-up lives in [`docs/sensei-manifesto.md`](docs/sensei-manifesto.md). The About section on the site follows that tone; the file itself is the longer source Cibi can edit.

The Sensai concept demo is [`demo.html`](demo.html). It uses the fictional roster in [`characters.md`](characters.md), the AI-generated concept art in `assets/images/`, and `assets/dojo-motif.svg`. Characters and poses are fictional concept material, not likenesses of the figures in the artwork.

## Tech stack

- Semantic HTML5 (`index.html`, `demo.html`)
- Modern CSS (`styles.css`, plus `demo.css` for the roster demo) — no framework, no build step
- Small vanilla scripts (`script.js` for the landing page; `demo.js` for the interactive figure stage, roster filters, and profile dialog)
- Self-hosted fonts (Orbitron, Exo 2, and a two-glyph Noto Serif JP subset), SIL Open Font License 1.1
- SVG logo, favicon, and dojo motif in `assets/`
- Local AI-generated concept art in `assets/images/`

Paths are relative (`./styles.css`, `./script.js`, `./assets/...`) so the site renders at `https://cbchakravarthi.github.io/xens-ai-website/` and, later, on a custom domain.

`.nojekyll` is included so GitHub Pages serves the files as-is.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/` for the landing page, or `http://127.0.0.1:8080/demo.html` for the Sensai character demo.

Any static file server works. Opening `index.html` directly in the browser also works because nothing depends on a build or a server route.

## Customization checklist

- **Logo.** Replace `assets/logo.svg` (header mark) and `assets/favicon.svg`. The word “Xens.ai” next to the mark is HTML in the header, so a full lockup image can replace both the `img` and the `.brand-name` span.
- **Motif.** `assets/dojo-motif.svg` is the geometric dojo pattern behind the hero.
- **Tagline and copy.** Hero, game, dojo, and About text are in `index.html`. The longer philosophy is `docs/sensei-manifesto.md`.
- **Contact email.** The public address is `hello@xens.ai`. Confirm it, then update the `mailto:` link (`#contact-email`) and the form’s `action` in `index.html`. The script reads the address from that link.
- **Form endpoint.** The form is a preview. It checks the fields in the browser and opens a `mailto:` draft. It does not store messages. To wire a real endpoint, replace the submit handler in `script.js`.
- **Artwork and Unreal screenshots.** Swap files in `assets/images/` (keep or update the `src` paths), rewrite the `alt` text, and update the credit list in the footer. These pictures are AI-generated concept art of fictional training scenes, not shots from the game.

## Artwork

All five images are AI-generated concept art. They show fictional martial artists in training scenes and are not depictions of the demo roster characters.

| File | On the page |
| --- | --- |
| `assets/images/karate-kaikan-dojo.jpg` | Hero |
| `assets/images/technique-instruction.jpg` | The Game |
| `assets/images/fighting-stance.jpg` | Forms |
| `assets/images/partner-training.jpg` | Virtual Dojo |
| `assets/images/dojo-group-practice.jpg` | Virtual Dojo |

## Fonts

- Orbitron — [The Orbitron Project Authors](https://github.com/theleagueof/orbitron), SIL OFL 1.1 (`assets/fonts/OFL-orbitron.txt`)
- Exo 2 — [The Exo 2 Project Authors](https://github.com/googlefonts/Exo-2.0), SIL OFL 1.1 (`assets/fonts/OFL-exo2.txt`)
- Noto Serif JP — Google, SIL OFL 1.1, subset to the characters 先生
