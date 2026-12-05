# Farzan’s portfolio: from the first mock-up to a site he owns

Status: the static first pass is built locally. The GitHub starter is `winenpot/farzaan-portfolio`; check its live URL before calling it published. GitHub Pages and Vercel are separate hosting steps, and no Govacho team-site change is part of this phase.

## What Farzan gets

- A personal portfolio built with the same Astro bento layout as `winenpot.github.io`, with his own work, typography and approved contact details. Its main action is “Selected work”, not “Download my CV”.
- A preview he can open on his phone before creating any account. Later, his own GitHub Pages site and a direct PDF download that still work with Ashkan’s PC turned off.
- One browser-based workflow for edits, a short Persian guide, and a second co-founder card on Govacho. No CMS account, Vercel account, domain purchase, paid AI subscription or local Node install required of Farzan.

| Item | Proposed location |
| --- | --- |
| New local repository | `C:\Users\crusa\Code\faarzan-portfolio` |
| Starter under Ashkan’s account | `github.com/winenpot/farzaan-portfolio` (separate from both existing repos) |
| Starter Pages rehearsal / fallback demo | `https://winenpot.github.io/farzaan-portfolio/` |
| Vercel review link | A separate demo project; share the actual assigned URL, not a guessed alias |
| Farzan’s permanent site | `https://USERNAME.github.io/`, where USERNAME is his chosen GitHub login in lowercase |
| Farzan’s direct public CV | `https://USERNAME.github.io/cv/Faarzan-CV-1405.pdf` |

## 1. Get the material right before making anything public

The supplied `public/cv/Faarzan-CV-1405.pdf` (moved here from the `Code` root) is a one-page, image-based, 22.8 MB design. Its headline reads **FARZAN SHIATI BALASBANEH**. Keep the two-a spelling in the filename and proposed repo slug; ask whether he wants *Farzan* or *Faarzan* on the site. “Graphic Designer & Co-founder” at Govacho comes from the studio brief. The CV gives us graphic design leadership, branding and animation-studio experience; it does not establish that he made a particular Govacho game.

Ask Farzan for one reply covering (a) display name, title and preferred public contact; (b) permission to distribute this exact PDF, including its phone, birth-date field and embedded Google Drive portfolio link, or a flattened public replacement; and (c) two or three images he may publish, with a title, his role and a one-line caption. The “SHOW PORTFOLIO” button really is a link. Do not copy its target or his client work into the public repo by default. If he wants to keep the link, test it signed out with his approval.

Do not commit a private original even temporarily. Deleting a later copy does not remove it from earlier commits or existing forks. If he supplies a public replacement, review its image, link annotations and metadata, not just its visible text. Keep the original locally in this repository until public release is approved. If no approved artwork is ready, show his experience in text and omit the gallery rather than inventing commissions. His CV cover could be a first design example only if he claims the design and approves the crop.

## 2. Start a clean sibling repo and show one screen

The local first pass exists at `C:\Users\crusa\Code\faarzan-portfolio` on `main`. It uses a fresh Astro codebase and leaves both reference working trees untouched. The full CV is in `public/cv/`; once the starter is pushed, that PDF and its embedded personal details become public. For further iterations, use the reference sites only as references; do not clone their history into the starter. Their local working trees contain unrelated changes and may differ from the current GitHub `main` branches. Do not pull over, stash, reset or commit those changes. Bring across only reusable code and fonts/assets whose redistribution is cleared. Keep original copyright notices; distinguish code permissions from rights to artworks and the CV.

Use the personal site as the layout reference: the wide name card beside a portrait, unequal card spans, inset dashed frames, small arrow chips and cards that open into detail.[1] Use Govacho for the feel of the labels and drawings, not its games or copy.[3] Farzan’s PDF already has the missing art direction: charcoal graph paper, warm cream panels, orange labels, muted teal, a monochrome portrait and a small pixel character. Keep the reference grid proportions; try his colors in the artwork and labels before recoloring whole surfaces.

First screen: on desktop, name and “View selected work” in the wide card, a portrait or approved monogram in the narrow one; directly below, one large artwork, a small Govacho tile and the CV link. On a phone, place the name and first work before the supporting tiles. Use the actual reference grid (one, six, then twelve columns) and self-hosted, licensed fonts with Persian glyphs. Preserve focus, touch targets and reduced-motion behavior. Default to the reference’s English navigation, show his Persian name if approved, and set Persian CV text right-to-left. A second full site language is optional, not part of this launch.

**Stop here:** show Ashkan and Farzan the same home screen at 375 px and 1440 px beside the reference. Agree on the proportions, accent colors and first featured work before building the rest or publishing anything.

## 3. Make the content and the fork portable

Keep Astro static and pnpm, as on the reference. Use the card and expanding-work patterns, not Ashkan’s ML demos, writing, proxy, personal stats, CMS tokens, analytics IDs or account-specific settings. The small site needs Home, Selected work and a readable HTML résumé with the PDF download. Link back to Govacho and show a contact method only if approved. Each work entry has a title, role, image, alt text and short description; optional fields should disappear cleanly.

| Future repo path | Purpose |
| --- | --- |
| `src/content/profile/bio.md` | The introduction Farzan can edit with GitHub’s pencil |
| `src/content/work/` and `public/work/` | One Markdown file per piece plus its approved, web-sized images |
| `public/cv/Faarzan-CV-1405.pdf` | Actual approved PDF committed as a normal Git file, not a Drive shortcut, local path or Git LFS pointer |
| `.github/workflows/deploy.yml` | Install from the lockfile, check, build `dist/` and deploy only after success |
| `README.fa.md` and `docs/Faarzan-Pages-FA.pdf` | The short owner guide, discoverable from the root README |

Set the Pages workflow name to `Deploy to GitHub Pages`, trigger on pushes to `main` and on `workflow_dispatch`, and use the standard Pages permissions. Farzan should not need a personal token or repository secret.[5][13] Read the actual Pages `origin` and `base_path` from `actions/configure-pages`; build for `/` on Vercel and the personal domain, and for `/<repo>/` on a project site.[16] Apply the base to navigation, artwork, fonts, PDF, canonical and social links. Do not ship an upstream `CNAME`, absolute `/work/` links that bypass the project prefix, `.env`, `.vercel` or an owner-specific CMS backend.

Before the first public push, run `pnpm install --frozen-lockfile`, `pnpm run check` and `pnpm build` from a clean checkout after creating the lockfile. Serve a build at `/` and a second under `/farzaan-portfolio/`. Test direct entry/refresh on work and CV pages, keyboard open/close, mobile layout, and all image/font/PDF requests. Search the output for Vincent/Ashkan identity, his email, repo-host assumptions and local paths. An intentional Govacho backlink or source attribution is fine. The PDF should download only when requested, not load with every visit.

## 4. Publish the starter and its CV, then verify both

Get approval for the public push; this also makes the PDF downloadable from GitHub. From the new repo, stage only reviewed files, review `git diff --cached --stat`, make the initial commit, then use `gh repo create winenpot/farzaan-portfolio --public --source=. --remote=origin --push` if the name is still free. If it already exists, stop and check its owner and contents. Do not create a repository in Farzan’s name or touch `winenpot/winenpot.github.io`.

In the starter’s **Settings → Pages**, choose **GitHub Actions**, then run the bundled workflow on `main`.[5][10] Open the actual project Pages URL and its `cv/Faarzan-CV-1405.pdf` URL in a signed-out window. The site should render, the PDF should open as a PDF (not a GitHub file-viewer page or HTML 404), and its downloaded SHA-256 should match the approved file. Check the same file exists in the remote repo at `public/cv/Faarzan-CV-1405.pdf`. Record the commit and the tested links. This rehearses the handoff without changing Ashkan’s personal homepage.

## 5. Give Farzan a free review link before he needs an account

If Farzan wants to see a demo **before** agreeing to a public repo or CV, reverse steps 4 and 5: deploy a local static build containing only material he cleared for preview to a separate Vercel project after Ashkan authorizes it. Leave out the PDF, contact details and Drive URL. He can review the design without a GitHub account or a public fork. Add the approved PDF and publish the starter only once he agrees. The final handoff always includes the actual PDF download.

With separate approval, import only the starter repo into a **new** Vercel project on Ashkan’s account. Astro preset, repo root, `pnpm build`, output `dist/`, no runtime secrets. Keep this personal review demo on Hobby only if eligible; do not sign up for a paid trial. Vercel’s Hobby terms restrict use to personal or non-commercial projects.[14] If Vercel is unavailable or not appropriate, send the verified starter Pages address from step 4. Do not reconnect Govacho’s existing Vercel project.

Open the actual share link without signing in. Use a project alias or an authorized share link that does not require Farzan to sign up. Send that link and the Persian guide. Once the PDF is approved and deployed, open its direct URL on a phone and send that verified link too. Ask him to check one thing first: “Does the first screen look like your work?” A Vercel demo is not private merely because it has not been advertised. Do not list the demo on Govacho without his approval.

## 6. Hand the website to its owner

Farzan creates and verifies his own GitHub account. On the starter he chooses **Fork**; in the fork form he selects his own account and names the repository **his actual lowercase login + `.github.io`**. The account name does not need to be `faarzan`. Keep the fork public for GitHub Free.[4][8] If he keeps the original repo name instead, his site can still work under `/<repo>/`; do not overwrite an existing personal-site repo.

Forking copies the project, not its hosting settings. In his fork: **Actions → enable workflows** if prompted; **Settings → Pages → Source: GitHub Actions**; **Actions → Deploy to GitHub Pages → Run workflow → main**.[5][10][15] On green, use **Settings → Pages → Visit site**. No config editing, terminal, payment, Vercel account or credentials from Ashkan. Subsequent commits to his own `main` deploy automatically.

The handoff test is his, not ours: change one sentence in `src/content/profile/bio.md` with the browser pencil, commit to his fork, then open the new page and the direct PDF on his phone. Both should work without signing in. His fork is now the source of truth. If a valid change looks wrong, restore the previous text or revert that commit in his own repo; do not force-push or blindly sync the starter over his work.

## 7. Add the second co-founder to Govacho

The local `govacho.com/team/index.html` is a placeholder, but production already has Ashkan’s card linking to his personal site.[2] Start a separate PR from freshly fetched Govacho `origin/main`, in a clean worktree. Recheck the roster first in case someone else has already added Farzan. Extend the existing `.roster` / `.member-card` structure and preserve Ashkan’s `01` card. For a second card use `02`, the agreed display name and **Graphic Designer & Co-founder**. The local `assets/team/` has untracked portrait candidates, including `farzan-team-page.jpg`; ask which crop he approves, or use the existing silhouette. Do not scoop up other untracked files. Follow the member-ID link-placement convention and update **both** the frame link and the text CTA.

Prefer Farzan’s verified personal Pages URL. If he wants to be listed before opening his account, use the public demo only with his permission, then change both links once. No dead `#` links. Verify a Govacho preview at mobile and desktop, both founder links, and the portfolio backlink. Merge/deploy only after Ashkan approves that specific change. Reopen `https://govachocom.vercel.app/team/` signed out and follow Farzan’s card all the way to his PDF. Leave the starter/demo alone until both people agree whether to keep or retire them.

**Done means:** Farzan owns the working site and can update it; the PDF exists in his remote repo and downloads from his site; Govacho takes a visitor to him without breaking Ashkan’s card. The next approval is only for a local first screen, not an upload or deployment.

Sources:
[1] https://winenpot.github.io
[2] https://govachocom.vercel.app/team
[3] https://govachocom.vercel.app
[4] https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
[5] https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
[8] https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo
[10] https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow
[13] https://docs.astro.build/en/guides/deploy/github
[14] https://vercel.com/legal/terms
[15] https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
[16] https://raw.githubusercontent.com/actions/configure-pages/main/action.yml
