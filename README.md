# Xens.ai website

Public marketing site for **Xens.ai** — Sensei, an AI teacher, and its flagship project: an interactive virtual reality martial arts game set in a social virtual dojo.

The live site is [https://www.xens.ai/](https://www.xens.ai/). GitHub Pages deploys this repository from `main` with the Actions workflow in [`.github/workflows/pages.yml`](.github/workflows/pages.yml). The custom domain is set in the repository **Settings → Pages**. DNS for `www.xens.ai` is managed at Wix. This repository does not include a `CNAME` file, because the site deploys with GitHub Actions and GitHub ignores that file.

The full brand write-up lives in [`docs/sensei-manifesto.md`](docs/sensei-manifesto.md). The About section on the site follows that tone; the file itself is the longer source Cibi can edit.

The Sensai concept demo is [`demo.html`](demo.html). It uses the fictional roster in [`characters.md`](characters.md), the AI-generated concept art in `assets/images/`, and `assets/dojo-motif.svg`. Characters and poses are fictional concept material, not likenesses of the figures in the artwork.

## Tech stack

- Semantic HTML5 (`index.html`, `demo.html`, `404.html`)
- Modern CSS (`styles.css`, plus `demo.css` for the roster demo) — no framework, no build step
- Small vanilla scripts (`script.js` for the landing page; `demo.js` for the interactive figure stage, roster filters, and profile dialog)
- Self-hosted fonts (Orbitron, Exo 2, and a two-glyph Noto Serif JP subset), SIL Open Font License 1.1
- SVG logo, emblem, favicon, and dojo motif in `assets/`, plus `favicon.ico` at the repository root
- Local AI-generated concept art in `assets/images/`
- `robots.txt` and `sitemap.xml` for the home page and demo

Paths are relative (`./styles.css`, `./script.js`, `./assets/...`) so the site renders on GitHub Pages and on `https://www.xens.ai/`.

`.nojekyll` is included so GitHub Pages serves the files as-is.

## Local development

From the repository root:

```bash
python3 -m http.server 8080
```

Open `http://127.0.0.1:8080/` for the landing page, or `http://127.0.0.1:8080/demo.html` for the Sensai character demo.

Any static file server works. Opening `index.html` directly in the browser also works because nothing depends on a build or a server route.

## Deployment

Pushes to `main` run the GitHub Pages workflow and publish the repository root. After the custom domain is saved in **Settings → Pages**, point the Wix DNS records at GitHub Pages as described in the GitHub Pages custom-domain documentation.

## Customization checklist

- **Logo.** The site uses an original X-shaped sword-guard (tsuba) emblem with rising-sun rays. `assets/logo.svg` is the cream horizontal lockup for the dark header and vermilion footer. `assets/logo-vermilion.svg` is the same lockup in vermilion. `assets/emblem.svg` and `assets/emblem-vermilion.svg` are the standalone marks. `assets/favicon.svg` and root `favicon.ico` are the browser icons. `assets/images/logo-hero.jpg` is the metallic emblem render used on the About section and as the social share image.
- **Motif.** `assets/dojo-motif.svg` is the geometric dojo pattern used on the demo.
- **Tagline and copy.** Hero, game, dojo, and About text are in `index.html`. The longer philosophy is `docs/sensei-manifesto.md`.
- **Contact email.** The public address is `hello@xens.ai`. It appears in the visible `mailto:` link on the contact section. The form script keeps the same address in the `CONTACT_EMAIL` constant in `script.js`.
- **Form.** The contact form checks the fields in the browser and opens a `mailto:` draft. It does not store messages. To wire a real endpoint, replace the submit handler in `script.js`.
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

## Logo

The mark is an original X-shaped sword guard (tsuba) with rising-sun rays. The cream horizontal lockup is used in the header and footer. The standalone emblem appears in the cinematic hero, and the metallic render is used on the About section and as the share image.

## Fonts

- Orbitron — [The Orbitron Project Authors](https://github.com/theleagueof/orbitron), SIL OFL 1.1 (`assets/fonts/OFL-orbitron.txt`)
- Exo 2 — [The Exo 2 Project Authors](https://github.com/googlefonts/Exo-2.0), SIL OFL 1.1 (`assets/fonts/OFL-exo2.txt`)
- Noto Serif JP — Google, SIL OFL 1.1, subset to the characters 先生
