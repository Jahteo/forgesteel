# Forge Steel — Fork Changes

This is a fork of [andyaiken/forgesteel](https://github.com/andyaiken/forgesteel). This file tracks changes made on top of the upstream repo.

## Hosted site

After merging to `main`, the app is automatically deployed to GitHub Pages:
**https://jahteo.github.io/forgesteel/**

---

## Changes

### Sync with upstream (andyaiken/forgesteel `main` @ `89ca01e`)

Keeps the fork in step with upstream. Updated by a weekly sync job, which keeps only one sync PR open at a time.

**Currently synced to:** upstream `89ca01e` ("Add standees"), on 2026-12-29.

#### 2026-12-29 round: `4e36b11..89ca01e` (18 commits)

**PR:** [#19](https://github.com/jahteo/forgesteel/pull/19) — `claude/upstream-sync-2026-12-08` (same sync PR)

Notable upstream changes:
- **Dice:** new dice types, dice effects and colours (new Settings options), and a **Roll** button in the footer
- **Motion:** animations across the hero panel, the builders and the app generally
- **Encounters:** stamina bars on combatant rows, minion counts on squads, a count of who's ready to act, event hints, and standees
- **Other:** special signature-ability displays, an improved monster builder, a rival damage fix, spelling and small UX fixes, and dependency updates

Conflicts and how they were resolved:
- `package.json` / `package-lock.json`: took upstream's versions (`@playwright/test` raised to `^1.66.1` to match `playwright`); kept the fork's scripts and dev dependencies; regenerated the lockfile
- `settings-modal.tsx`: combined both sides' imports (upstream's dice colour controls, and the `SaveOutlined` icon the fork's Backup and Restore section uses)
- Fix after the merge: upstream removed antd's `Tooltip` import from `encounter-group-panel.tsx`, which the fork's one-click ✕/✓ defeat toggles still use; restored it (the type check caught this)

**Screenshots:**

| | Before | After |
|---|--------|-------|
| Session director, encounter running | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-29-director-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-29-director-after.png) |

#### 2026-12-22 round: `5d7ceba..4e36b11` (10 commits)

**PR:** [#19](https://github.com/jahteo/forgesteel/pull/19) — `claude/upstream-sync-2026-12-08` (same sync PR)

Notable upstream changes:
- **Hero page redesign:** a summary header with ancestry, class, skills and languages as chips; abilities shown as cards; Stamina, Recoveries, Drama and Surges in a sidebar
- **Dropbox storage:** a new cloud storage option, alongside local and Warehouse/Patreon storage
- **Session:** regional maps, a game table for requests, polls and offers, party hero tokens, items in chat, and changes to sharing access (the session tabs and the Sharing button moved)
- **Maps:** curved tiles and walls, and a token-dragging fix
- **Other:** dependency updates and a scroll fix

Conflicts and how they were resolved:
- `package.json` / `package-lock.json`: took upstream's versions (`@playwright/test` raised to `^1.66.0` to match `playwright`); kept the fork's scripts and dev dependencies; regenerated the lockfile
- `session-director-page.tsx`: took upstream's new `finishSessionElement` signature (it now takes hero tokens) alongside the fork's `importSession`. Upstream removed its "used ability" modal, so only the fork's Save / Load helper is kept there; the Save / Load menu is unchanged
- Fix in the merge: `BackupLogic.parseSession` now fills in upstream's new `regionMaps`, `table` and `heroTokens` for older session files

**Screenshots:**

| | Before | After |
|---|--------|-------|
| Session director, encounter running | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-22-director-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-22-director-after.png) |
| Hero | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-22-hero-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-22-hero-after.png) |

#### 2026-12-15 round: `c62266c..5d7ceba` (34 commits)

**PR:** [#19](https://github.com/jahteo/forgesteel/pull/19) — `claude/upstream-sync-2026-12-08` (same sync PR as the 2026-12-08 round)

Notable upstream changes:
- **Connected players (behind a feature flag):** the director can host a campaign that players join from their own devices, with hero claiming, a shared chat, dice and ability rolls, a TURN relay server, an X-card, and a "Second Screen" that replaces the old Player View button
- **Encounters:** encounter objectives with success tracking, rescaling an encounter for a different party, reinforcements that arrive in a given round, group colours, duplicating monsters, captain bonuses, tracking triggered actions, undo and redo in the encounter runner, and auto-generated monsters
- **Tactical maps:** textured floors, map levels, line of sight, measuring, pings, door fixes, and abilities used on the map
- **Adventures:** a reworked plot graph and renderer
- **UI:** another redesign (new header and footer colours, a Help page, a new welcome page), sourcebook-listing changes, and refreshed screenshots

Conflicts and how they were resolved:
- `package.json`: took upstream's versions and new scripts (`screenshots:setup`, `live`); kept the fork's scripts and the `tsx`, `@types/node` and `@playwright/test` dev dependencies (`@playwright/test` raised to `^1.65.2` to match `playwright`). `package-lock.json`: took upstream's, then regenerated it with `npm install`
- `app-routes.tsx`, `app-footer.tsx`, `use-session-actions.tsx`: kept both sides (the fork's `dataService`, `'backup'` footer page and `UpdateLogic` import for `importSession`, plus upstream's new values)
- `session-director-page.tsx`: took upstream's header buttons (Open Second Screen, Campaigns, Hosting, Sharing); the old Player View button is gone upstream. The fork's **Save / Load** menu is kept after them
- `encounter-run-panel.tsx`: upstream moved the panel onto an undo history (`updateEncounter`), so the fork's minion-squad defeat and its captain clean-up now go through `updateEncounter`, which also saves the change (replacing the fork's own `props.onChange` fix for hero-controlled monsters)
- `encounter-group-panel.tsx`: combined both sides' imports; the one-click ✕/✓ buttons are unchanged
- `encounter-logic.ts` and its tests: kept the fork's `setSlotDefeated` and `clearDefeatedCaptains` alongside upstream's new helpers. Overlap: upstream's new `clearCaptain` clears the captain when a monster leaves the encounter, while the fork's `clearDefeatedCaptains` clears it when the captain is defeated
- Fix after the merge: `BackupLogic.parseSession` now fills in upstream's new `campaigns` list for older session files (a fork test caught this)

**Screenshots:**

| | Before | After |
|---|--------|-------|
| Session director, encounter running | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-15-director-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-15-director-after.png) |
| Library: tactical map | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-15-map-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-15-map-after.png) |
| Welcome page | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-15-welcome-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-15-welcome-after.png) |

#### 2026-12-08 round: `3c6b4ab..c62266c` (3 commits)

**PR:** [#19](https://github.com/jahteo/forgesteel/pull/19) — `claude/upstream-sync-2026-12-08`

Notable upstream changes:
- **Illustrated tactical maps** (`c62266c`): maps are now drawn on a canvas with floors, walls, doors and light sources (new `map-canvas` and `map-light` components, a lighting edit mode, and a model and update-logic change for lights)
- **UX refresh** (`a764c27`): new colour tokens and a lighter theme across most panels. In a running encounter the sidebar now starts hidden on tablets and opens as a drawer on phones, and the Add buttons become icon-only on phones. Heroes made from pregens get their primary characteristics inferred
- **Dependencies and data** (`6008853`): updated dependencies (Vite 8.4, `@stylistic/eslint-plugin` 6, with the matching lint-rule change); a new "for companion" feature type, so the spark beastheart's companion gets its damage immunities; rules-text fixes to classes, monsters, terrain and the Age of Secrets sourcebook

Conflicts and how they were resolved:
- `package.json`: took upstream's versions; kept the fork's `claude-screenshot-for-pr` and `claude-record-demo-for-pr` scripts and the `tsx`, `@types/node` and `@playwright/test` dev dependencies (`@playwright/test` raised to `^1.65.1` to match upstream's `playwright`)
- `package-lock.json`: took upstream's lockfile, then regenerated it with `npm install`
- Auto-merged without conflicts: `vite.config.ts` (the fork's `GITHUB_PAGES` base path kept alongside upstream's new chunking option) and `encounter-run-panel.tsx` (the fork's minion-squad defeat wiring kept alongside upstream's phone and tablet sidebar changes)
- Overlap: upstream's phone layout for running encounters overlaps the fork's open PR [#15](https://github.com/jahteo/forgesteel/pull/15) (phone layouts), which will need to merge against it

**Screenshots:**

| | Before | After |
|---|--------|-------|
| Session director, encounter running | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-08-director-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-08-director-after.png) |
| Library: tactical map | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-08-map-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-08-map-after.png) |
| Hero | ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-08-hero-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/upstream-sync-2026-12-08/screenshots/upstream-sync-2026-12-08-hero-after.png) |

#### Earlier round: `3c6b4ab` (218 commits)

**PR:** [#14](https://github.com/jahteo/forgesteel/pull/14) — `claude/festive-maxwell-i3mo26`

Merges 218 upstream commits into the fork. Upstream reworked the encounter group panel and added its own per-monster Defeated/Active/Hidden popover (`…` menu). The fork's one-click dead/alive toggle is kept alongside it, but now reuses upstream's code: the per-monster button calls upstream's `onSetDefeated`, so the only fork-specific prop left is `onSetSlotDefeated` for the minion-squad button. Also fixes two upstream bugs found along the way: defeating a captain from the `…` menu didn't clear it from its minion squad, and defeated/hidden changes to hero-controlled monsters weren't saved.

**How to test:**
1. Run `npm install`, then `npx vite --host` and open http://localhost:5173
2. Open an encounter and run it
3. Check that the one-click toggle (✕ / ✓ icon) on monster rows and minion squads still flips defeated state, and that upstream's `…` popover on each monster also works
4. Make a monster captain of a minion squad, defeat the captain (via either the ✕ button or the `…` menu), and check the squad shows "No captain"
5. Defeat a minion squad with its ✕ button and check every minion in it is struck through; reload and check it's still defeated

**Files changed:**
- `src/components/panels/encounter-group/encounter-group-panel.tsx` — took upstream layout; one-click buttons now call upstream's `onSetDefeated` (per monster) and a new `onSetSlotDefeated` prop (minion squad)
- `src/components/panels/run/encounter-run/encounter-run-panel.tsx` — removed fork's `toggleMonsterDefeated` / `toggleMinionSlotDefeated`; added `setSlotDefeated`; upstream's `setDefeated` now clears defeated captains; hero-controlled `setMonsterDefeated` / `setMonsterHidden` now call `props.onChange`
- `src/logic/encounter-logic.ts` — new shared helpers `setSlotDefeated` and `clearDefeatedCaptains` (the latter replaces a duplicated inline block)
- `src/components/panels/health/health-panel.tsx` — minion-squad defeat uses `EncounterLogic.setSlotDefeated`
- `src/logic/encounter-logic.test.ts` — tests for the two new helpers
- `package.json` / `package-lock.json` — took upstream dependencies; kept fork's `claude-screenshot-for-pr` / `claude-record-demo-for-pr` scripts plus `tsx` and `@playwright/test`; dropped unused `puppeteer`; added `@types/node` (needed by the fork's `vite.config.ts`, previously pulled in transitively)
- `.gitignore` — kept both sides' entries
- Merged `main` after [#16](https://github.com/jahteo/forgesteel/pull/16) (backup/restore): ported its wiring onto upstream's structure — `importSession` moved to `src/hooks/use-session-actions.ts` (using `UpdateLogic.updateSession`), the Backup page route and session page props to `src/components/main/app-routes.tsx`, and the Backup page styles to upstream's theme tokens

**Screenshots:**

| Before | After |
|--------|-------|
| ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/festive-maxwell-i3mo26/screenshots/before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/festive-maxwell-i3mo26/screenshots/after.png) |

**Upstream PR notes:** The sync itself is fork-only. The two bug fixes (captain clean-up in the `…` menu path, missing `props.onChange` for hero-controlled monsters) and the `EncounterLogic` helpers are good upstream candidates on their own; the one-click toggle could follow as a small optional "quick defeat" PR.

### Require the branch preview URL in every PR description

**PR:** [#17](https://github.com/jahteo/forgesteel/pull/17) — `claude/pr-preview-url`

Every PR description must now include its branch preview URL (`https://jahteo.github.io/forgesteel/preview/<branch-slug>/`), so changes can be tried in a browser — including on a phone — without running them locally. `CLAUDE.md` documents the requirement, how the URL is derived from the branch name (matching the `fork-branch-previews.yml` workflow) and a one-line command to work it out; the PR template gains a `## Preview` section.

**How to test:**
1. Open a new PR on GitHub — the description template has a **Preview** section
2. Run the command in `CLAUDE.md` → *Branch preview URL* on any branch and check it matches the URL in that branch's `Fork — Branch Preview Deploy` workflow summary

**Files changed:**
- `CLAUDE.md` — new requirement and a *Branch preview URL* section
- `.github/pull_request_template.md` — new `## Preview` section

**Upstream PR notes:** Fork-only (the preview deployments are fork-specific); never upstream.

### Backup / restore everything, and session export / import

**PR:** [#16](https://github.com/jahteo/forgesteel/pull/16) — `claude/data-export-import`

Makes the **Backup page** the one place to back up and restore: it now has **Export Everything / Import Everything** (heroes, homebrew sourcebooks, the director session, settings and hidden sourcebooks in one `.ds-backup` file), **Export Session / Import Session** (the running session, with live encounter state, as a `.ds-session` file), and the existing per-hero / per-sourcebook downloads — plus the normal header and footer. After **Export Everything**, and before confirming **Import Everything**, a collapsible tree shows exactly what the backup contains (heroes by party folder, each homebrew sourcebook's contents, the session's encounters/montages/counters, and settings). **Settings → Backup and Restore** has the Export/Import Everything buttons for quick access and a link to the Backup page; the session page's **Save / Load** menu has the session export/import. Previously there was no way to back up a session, and the Backup page only saved heroes and sourcebooks one file at a time.

**How to test:**
1. Run `npx vite --host` and open http://localhost:5173
2. Open **Settings** (footer) → **Backup and Restore** → **Export Everything** — a `Forge Steel Backup <date>.ds-backup` file downloads. Click **Open the Backup Page for more options** — Settings closes and the Backup page opens (also reachable from the welcome page's menu → **Backup**)
3. On the Backup page, change or delete something (e.g. delete a hero first), then **Import Everything...** and pick the file — a summary shows the backup's date and contents; **Replace My Data** → confirm, and the app reloads with the backed-up data
4. Start an encounter and change something (e.g. malice); on the Backup page (or the session page's **Save / Load**) **Export Session**, finish the encounter, then **Import Session...** → **Replace Session** → confirm — the encounter is back as it was

**Files changed:**
- `src/logic/backup-logic.ts` *(new)* — builds, checks, summarises, outlines (as a tree) and restores backups through `DataService` (so it works with local storage and Warehouse/Patreon cloud storage, fetching full heroes where cloud storage only lists summaries); parses session files. Connection settings (which hold access tokens) are deliberately left out of backups
- `src/logic/backup-logic.test.ts` *(new)* — 19 unit tests, including a backup → restore round trip, the contents tree,, full heroes from cloud storage, and rejection of wrong/damaged/newer files
- `src/components/panels/backup/backup-restore-panel.tsx` *(new)* — Export/Import Everything UI, shared by the Backup page and Settings
- `src/components/panels/backup/backup-contents-tree.tsx` *(new)* — the collapsible tree of a backup's contents, shown after export and before import
- `src/components/panels/backup/session-file-panel.tsx` *(new)* — Export/Import Session UI, shared by the Backup page and the session page
- `src/components/pages/backup/backup-page.tsx` / `.scss` — Backup page rebuilt around those panels, with header, footer, and phone layout
- `src/components/modals/settings/settings-modal.tsx` — **Backup and Restore** section (quick buttons + link to the Backup page)
- `src/components/pages/session/director/session-director-page.tsx` — **Save / Load** header menu
- `src/components/main/main.tsx` — `importSession`; Backup page route gets the data service, connection settings and footer
- `src/components/panels/app-footer/app-footer.tsx` — allows `'backup'` as a footer page

**Screenshots:**

| Before | After |
|--------|-------|
| ![Before](https://raw.githubusercontent.com/jahteo/forgesteel/claude/data-export-import/screenshots/backup-before.png) | ![After](https://raw.githubusercontent.com/jahteo/forgesteel/claude/data-export-import/screenshots/backup-after.png) |

Contents tree after exporting (left) and before importing (right):

![Backup contents tree](https://raw.githubusercontent.com/jahteo/forgesteel/claude/data-export-import/screenshots/backup-tree.png)

**Upstream PR notes:** Good upstream candidate — upstream has no session export or whole-app backup either. When merging into the upstream sync (#14), `main.tsx` needs `UpdateLogic.updateSession` instead of `SessionUpdateLogic.updateSession` (upstream centralised its update logic) and the Backup page route moves to upstream's `app-routes.tsx`; `backup-logic.ts` and the two panels don't depend on the update modules.

### Multi-branch GitHub Pages preview deployments

**PR:** [#7](https://github.com/jahteo/forgesteel/pull/7) — `claude/github-pages-multi-branch-x634e5`

Adds a fork-specific GitHub Actions workflow that automatically deploys every non-`main` branch to a preview URL at `https://jahteo.github.io/forgesteel/preview/<branch-name>/`. When a branch is deleted (e.g. after merging a PR), the workflow automatically removes the corresponding preview subdirectory from the `gh-pages` branch. Also updates the main `github-pages.yml` to use `peaceiris/actions-gh-pages` (deploying to the `gh-pages` branch root) instead of `actions/deploy-pages`, which is required for subdirectory coexistence.

**How to test:**
1. Push any non-`main` branch to `origin`
2. Watch the `Fork — Branch Preview Deploy` workflow run in the Actions tab
3. Visit `https://jahteo.github.io/forgesteel/preview/<slugified-branch-name>/` — app should load
4. Delete the branch (or merge the PR and delete it) — the cleanup job should remove the preview subdirectory

**Files changed:**
- `.github/workflows/fork-branch-previews.yml` — new fork-specific workflow: preview deploy on push, cleanup on branch delete
- `.github/workflows/github-pages.yml` — switched from `actions/deploy-pages` to `peaceiris/actions-gh-pages` for `gh-pages`-branch-based deployment

**Upstream PR notes:** `fork-branch-previews.yml` is entirely fork-specific and should never be upstreamed. The change to `github-pages.yml` is a deployment mechanism swap — hold for upstream until the preview approach is validated. Note: after this PR is merged, the GitHub Pages source in repo Settings must be changed from "GitHub Actions" to "Deploy from a branch → gh-pages / (root)" once the first `gh-pages` branch push has been created.

---

### Playwright screenshot tooling + PR screenshot requirements

**PR:** [#3](https://github.com/jahteo/forgesteel/pull/3) — `claude/playwright-screenshots-aThS7`

Adds a Playwright-based screenshot script so any developer or AI agent can capture the app at any route or element from the command line. Also establishes a hard requirement that every UI-touching PR includes before/after screenshots in its description, enforced via a PR template and documented in `CLAUDE.md`.

**How to test:**
1. Run `npx vite --host` (leave it running)
2. Take a screenshot: `npm run screenshot -- / screenshots/home.png`
3. Verify `screenshots/home.png` was created and shows the app

**Files changed:**
- `scripts/screenshot.ts` — CLI screenshot tool (route, output path, optional CSS selector)
- `playwright.config.ts` — Playwright config with Chromium auto-detection
- `package.json` — added `screenshot` script and `@playwright/test` / `tsx` dev deps
- `CLAUDE.md` — screenshot workflow docs and mandatory PR requirement
- `.github/pull_request_template.md` — pre-fills new PRs with a before/after screenshot table
- `screenshots/.gitkeep` — tracks the screenshots directory in git

**Upstream PR notes:** This is fork-specific infrastructure (the CLAUDE.md AI instructions, PR template with our repo URLs). The `playwright.config.ts` and `scripts/screenshot.ts` are generic and could be upstreamed, but are low priority for upstream since they add a dev dependency. Hold for now.

---

### One-click dead/alive toggle on monster rows

**PR:** [#1](https://github.com/jahteo/forgesteel/pull/1) — `claude/monster-dead-alive-toggle-Qa4Xa`

Adds a single-click toggle button to each monster row (and minion slot header) in the encounter run panel, so a GM can mark a monster as defeated or alive without opening the full health drawer.

- Alive monsters show a ✕ (`CloseCircleOutlined`) button — click to mark defeated
- Defeated monsters show a ✓ (`CheckCircleOutlined`) button — click to mark alive
- Defeated monsters display with a strikethrough name
- Defeating a non-captain cleans up any stale `captainID` references on minion slots
- Defeating a minion slot header marks all monsters in that slot as defeated

**Files changed:**
- `src/components/panels/encounter-group/encounter-group-panel.tsx` — toggle button UI and new `onToggleDefeated` / `onToggleMinionSlotDefeated` props
- `src/components/panels/run/encounter-run/encounter-run-panel.tsx` — `toggleMonsterDefeated` and `toggleMinionSlotDefeated` state handlers

**Screenshots:**

![Overview](docs/screenshots/overview.png)
![Mark as defeated tooltip](docs/screenshots/tooltip-defeat.png)
![Mark as alive tooltip](docs/screenshots/tooltip-alive.png)

---

### GitHub Pages deployment

**Commit:** `fa42bc9`

Adds a GitHub Actions workflow (`.github/workflows/github-pages.yml`) that builds the Vite app and deploys it to GitHub Pages on every push to `main`. Also supports manual dispatch from any branch via the Actions tab.

- `vite.config.ts` sets `base: '/forgesteel/'` when `GITHUB_PAGES=true` (set by the workflow); local dev is unaffected
- To manually deploy before a PR is merged: **Actions → Deploy to GitHub Pages → Run workflow → select branch**

**One-time setup required:** In repo **Settings → Pages → Source**, select **GitHub Actions**.

---

## Running locally

```bash
git clone https://github.com/jahteo/forgesteel.git
cd forgesteel
npm install
npm run dev
```

App is available at `http://localhost:5173/`.
