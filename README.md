# Xens.ai website

Public marketing site for **Xens.ai** — Sensei, an AI teacher, and its flagship project: an interactive virtual reality martial arts game set in a social virtual dojo.

This repository is a static preview meant to be hosted from the repository root. It does not add a `CNAME` file, and it does not point the live `xens.ai` domain anywhere.

The full brand write-up lives in [`docs/sensei-manifesto.md`](docs/sensei-manifesto.md). The About section on the site follows that tone; the file itself is the longer source Cibi can edit.

The Sensai concept demo is [`demo.html`](demo.html). It uses the fictional roster in [`characters.md`](characters.md), the photographs in `assets/images/`, and `assets/dojo-motif.svg`. Characters and poses are fictional concept material, not likenesses of the people in the photographs.

## Tech stack

- Semantic HTML5 (`index.html`, `demo.html`)
- Modern CSS (`styles.css`, plus `demo.css` for the roster demo) — no framework, no build step
- Small vanilla scripts (`script.js` for the landing page; `demo.js` for the interactive figure stage, roster filters, and profile dialog)
- Self-hosted fonts (Fraunces, Outfit, and a two-glyph Noto Serif JP subset), SIL Open Font License 1.1
- SVG logo, favicon, and dojo motif in `assets/`
- Local photographs in `assets/images/`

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
- **Photographs and Unreal screenshots.** Swap files in `assets/images/` (keep or update the `src` paths), rewrite the `alt` text, and update the credit list in the footer and the table below. Drop in Cibi’s own photos or Unreal Engine dojo screenshots the same way — these pictures are reference photography of real training, not shots from the game.

## Photographs

All five images were downloaded from Wikimedia Commons, then resized and recompressed for the web. Adaptations stay under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Replace them freely; if a replacement is not under CC BY-SA, remove the old credit.

| File | On the page | Author | Source |
| --- | --- | --- | --- |
| `assets/images/karate-kaikan-dojo.jpg` | Hero | Renate Hano | [Traditional Dojo – Karate Kaikan](https://commons.wikimedia.org/wiki/File:Traditional_Dojo_-_Karate_Kaikan.jpg) |
| `assets/images/technique-instruction.jpg` | The Game | Ale RaFlo | [Precisión y armonía en movimiento, Musha Dojo](https://commons.wikimedia.org/wiki/File:Precisi%C3%B3n_y_armon%C3%ADa_en_movimiento,_Club_de_Karate_Musha_Dojo,_Karate_Kyokushin-Kan.jpg) |
| `assets/images/fighting-stance.jpg` | Forms | Norkiña | [Kumite-no-Kamae, Musha Dojo](https://commons.wikimedia.org/wiki/File:Karate,_pr%C3%A1ctica_de_Kumite-no-Kamae_(guardia_de_combate).jpg) |
| `assets/images/partner-training.jpg` | Virtual Dojo | Ale RaFlo | [Kihon kumite, Musha Dojo](https://commons.wikimedia.org/wiki/File:Kihon_kumite,_precisi%C3%B3n_y_conexi%C3%B3n_en_la_pr%C3%A1ctica.jpg) |
| `assets/images/dojo-group-practice.jpg` | Virtual Dojo | Norkiña | [Kihon and kiai, Musha Dojo](https://commons.wikimedia.org/wiki/File:Karate,_pr%C3%A1ctica_de_Kihon_(t%C3%A9cnicas_b%C3%A1sicas)_y_Kiai_en_Musha_Dojo.jpg) |

## Fonts

- Fraunces — [The Fraunces Project Authors](https://github.com/undercasetype/Fraunces), SIL OFL 1.1 (`assets/fonts/OFL-fraunces.txt`)
- Outfit — [The Outfit Project Authors](https://github.com/Outfitio/Outfit-Fonts), SIL OFL 1.1 (`assets/fonts/OFL-outfit.txt`)
- Noto Serif JP — Google, SIL OFL 1.1, subset to the characters 先生
