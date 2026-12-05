# Farzan Shiati Balasbaneh — portfolio

A small static Astro site, inspired by [winenpot.github.io](https://winenpot.github.io/) and [Govacho](https://govachocom.vercel.app/). Its identity and copy are Farzan's, not a clone of another person's résumé. No external API or paid hosting needed.

## Run locally

```sh
pnpm install
pnpm check
pnpm build
pnpm test
pnpm dev
```

Open http://localhost:4321/ . For a release, run `pnpm build` and `pnpm preview`.

## Editing without coding

- Introduction: `src/content/profile/bio.md` — edit with GitHub's pencil.
- Work: add a Markdown file in `src/content/work/` following `visual-resume.md`; put its web-sized image in `public/work/`. Image paths in frontmatter start at `/work/` and are made portable by the site.
- CV: replace `public/cv/Faarzan-CV-1405.pdf` (same filename keeps links intact). This PDF includes personal information and the embedded portfolio link. In a public GitHub repository anyone can download it; update the PDF before future pushes if needed.
- First-pass screenshots: [desktop](docs/previews/home-desktop.png) and [375px mobile](docs/previews/home-mobile.png). These are local review snapshots, not a public demo.
- Persian step-by-step guide: [README.fa.md](README.fa.md) and [docs/Faarzan-Pages-FA.pdf](docs/Faarzan-Pages-FA.pdf).
- Project plan and publication checklist: [docs/Faarzan-Portfolio-Plan.md](docs/Faarzan-Portfolio-Plan.md).

## Publish after review

A fork named `YOUR-LOGIN.github.io` deploys at `https://YOUR-LOGIN.github.io/`. A regular fork named anything else deploys at `https://YOUR-LOGIN.github.io/REPO/`. The workflow reads the actual GitHub Pages URL and configures the correct prefix for every link; no config file edit. First enable Actions on the fork, set **Settings → Pages → GitHub Actions**, and run **Deploy to GitHub Pages**. Every later commit to `main` deploys automatically. `SITE_URL=https://example.com/ pnpm build` can be used for a custom host or Vercel.

The original CV is an image-only PDF (large download, loaded only when clicked). No contact links or client work are invented. The site uses self-hosted IBM Plex Mono (see `public/fonts/OFL-IBMPlexMono.txt`) and system serif/body fonts; no external font CDN.
