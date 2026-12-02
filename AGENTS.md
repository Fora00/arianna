# arianna — read this first

The site of **Arianna Tomelleri**, fisioterapista OMPT in Verona (Via Murari Brà 38):
rehabilitation of musculoskeletal disorders — back and neck pain, recovery after
an injury. Italian + English. No domain yet. Repo **`Fora00/arianna` (public)**; every push to `main` deploys the noindex
preview https://fora00.github.io/arianna/ (`.github/workflows/deploy.yml`), with the red review marks and
`/domande/` for Arianna. Without `SITE_ORIGIN` the `siteUrl` is the placeholder `https://arianna.example`.
A standalone repo built from the **website factory**: everything needed to
install, check and build is inside this folder.

| Folder | What |
|---|---|
| `site/` | The Astro site (package `arianna`). Copy in `src/i18n/{it,en}.json`; practice data (address, phone, email) in `src/site.config.ts` → `practice`. One page per language pair: `pages/en/x` imports `pages/x` (`src/lib/locale.ts`). |
| `vendor/` | **Copied from the factory by `pnpm sync arianna` — never edit here.** `@factory/common`, `@factory/design-system`, `tsconfig.base.json`, the factory's scripts, CONVENTIONS and DECISIONS. |
| `ispiration/` | Material supplied by Arianna (flyer, photos). Read-only reference: copy into `site/src/assets/` to use one. |
| `scripts/` | `precommit.sh` (the git hook, once there is git). |
| `plan/` | This project's memory between sessions (git-ignored): BRIEF, ROADMAP, RESUME, DECISIONS. |

## At the start of every session

1. Read `plan/ROADMAP.md` (the header is the current state), then `plan/RESUME.md` and `plan/BRIEF.md` — the BRIEF's **health-advertising rule** binds every line of copy.
2. Read `vendor/plan/CONVENTIONS.md` before writing code — the factory's rules apply here too.
3. Run `pnpm vendor:check`: if `vendor/` was edited by hand, stop and say so.

## Commands

`pnpm install` · `pnpm dev` · `pnpm check` · `pnpm build` · `pnpm budget` (100 KB first visit, zero JS) ·
`pnpm a11y [--only light|dark]` · `pnpm responsive` · `pnpm golive [--offline]` · `pnpm vendor:check` ·
`pnpm --filter arianna favicon` (rewrites the "AT" favicons; Mac only).
Preview build as CI does it: `cd site && SITE_ORIGIN=https://fora00.github.io SITE_BASE=/x/ PUBLIC_DEMO=1 pnpm build`,
then `pnpm budget|a11y|responsive --base /x/`; plain `pnpm build` afterwards. `/domande/` (questions for
Arianna) and the red review marks exist only in dev and preview builds.
Every internal path goes through `url()` / `href()` (`site/src/lib/path.ts`, `locale.ts`).
pnpm only, never npm/yarn. The pre-commit hook runs vendor check, check, build, budget and a11y.

## Shared code

A change to `vendor/` is a change to the factory: make it in the factory repo
(`common/` or `design-system/`), then run `pnpm sync arianna` there and `pnpm install`
here if a package.json changed. An edit made directly in `vendor/` is reported as
drift and blocks the next sync.

## At the end of every session

1. Prepend a session block to `plan/RESUME.md` (same template, newest first, max **5** blocks; older ones collapse into `## Archive`).
2. Update the three-line header of `plan/ROADMAP.md`.
3. A choice a future session might reverse → append to `plan/DECISIONS.md`.

## Never

- Edit `vendor/` (see above) or anything under `ispiration/`.
- Run `git`, create a repo, push or deploy without the user saying so.
- Write promotional health copy: no promised results, no offers or discounts, no
  testimonials used as advertising (L. 145/2018 c. 525 — `plan/BRIEF.md`).
- Publish her PEC as the contact address, or the P.IVA before it is confirmed (`plan/BRIEF.md`).
- Add client JS without an explicit request: the site ships zero JS and `pnpm budget` enforces 100 KB.
