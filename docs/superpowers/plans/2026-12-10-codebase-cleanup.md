# Personal Site Codebase Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove confirmed legacy material and consolidate the homepage's data, responsive boundary, stylesheet ownership, and browser-level visual contracts without changing the approved site.

**Architecture:** Keep the existing component primitives and page composition. Make `HOME_DESTINATIONS` the homepage domain model, keep geometry utilities generic, split global CSS by feature ownership, and use Playwright for computed-style and breakpoint behavior that only a browser can verify.

**Tech Stack:** Next.js 16.4.6, React 19, TypeScript, CSS, Vitest/Testing Library, Playwright

**Spec:** `docs/superpowers/specs/2026-12-10-codebase-cleanup-design.md`

## Global Constraints

- Preserve approved copy, URLs, brand treatments, accessibility, interaction behavior, screenshots, and page semantics.
- Keep the existing retro primitives; add no dependencies or generic component framework.
- Use `768px` as the homepage layout and desktop-only Easter Egg threshold.
- Delete only the untracked paths explicitly listed in the spec; leave the tracked start-page-builder handoff untouched.

## Review Focus

- Destination previews and Visit links must resolve to the same canonical URL after hardcoded preview URLs are removed.
- All three identity words must still map to their intended cards, and missing overlap data must not trigger the Easter Egg.
- CSS import order must preserve theme variables before internal-page and homepage consumers.
- At 767px the homepage must be single-column; at 768px it must use the desktop grid and permit the Easter Egg.
- Exact If It's True computed typography must remain correct on desktop and mobile after the source-string test is removed.

---

### Task 1: Consolidate destination and identity data

**Files:**
- Modify: `src/components/home/homeContent.ts`
- Modify: `src/components/home/DestinationCard.tsx`
- Modify: `src/components/home/DestinationCard.test.tsx`
- Modify: `src/components/home/DraggableIntroduction.tsx`
- Modify: `src/components/home/DraggableIntroduction.test.tsx`
- Modify: `src/components/home/HomeExperience.tsx`
- Modify: `src/lib/identityTrigger.ts`
- Modify: `src/lib/identityTrigger.test.ts`
- Modify: `src/app/page.test.tsx`

**Interfaces:**
- Produces: immutable `HOME_DESTINATIONS` records containing `key`, `identityWord`, title/copy, `href`, and preview; derived `HomeDestination` and `DestinationKey` types; `destinationKeyForIdentityWord(word: string): DestinationKey | undefined`; generic `allIdentityTargetsMatched(overlaps: readonly number[], threshold?: number): boolean`.
- Consumes: existing card, draggable text, and overlap geometry behavior.

- [ ] Add failing tests proving each destination has the approved identity word, both card links use `destination.href`, the word lookup is derived from destination data, and the generic overlap predicate rejects empty/missing/below-threshold values.
- [ ] Run the focused destination, draggable, identity, and homepage tests; confirm failures reflect the old hardcoded model.
- [ ] Implement the immutable destination model and lookup; remove hardcoded preview URLs and component-local identity mapping.
- [ ] Refactor `HomeExperience` to calculate an ordered overlap array from `HOME_DESTINATIONS`; make the overlap utility independent of homepage types.
- [ ] Run the focused tests and full unit suite; expect all tests to pass.
- [ ] Commit as `refactor: centralize homepage destination data`.

### Task 2: Split stylesheet ownership and remove dead hooks

**Files:**
- Modify: `src/app/globals.css`
- Create: `src/app/retro.css`
- Create: `src/app/internal-pages.css`
- Create: `src/app/home.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/components/home/HomeExperience.tsx`
- Modify: `src/components/home/DraggableIntroduction.tsx`
- Modify: `src/components/home/IdentityDialog.test.tsx`
- Modify: `src/test/accessibility.test.tsx`
- Modify: `src/app/page.test.tsx`
- Modify: `tests/visual/retro-pages.spec.ts`

**Interfaces:**
- Produces: ordered root imports `globals.css`, `retro.css`, `internal-pages.css`, `home.css`; shared `768px` CSS/JavaScript desktop boundary.
- Consumes: the components and destination model from Task 1.

- [ ] Add a failing Playwright breakpoint test that sets the viewport to 767px and 768px and checks the destination grid's computed column count at each width.
- [ ] Run that focused browser test; confirm it fails at 767px against the old 740px layout boundary.
- [ ] Move CSS without changing declarations: foundations remain in `globals.css`, shared retro primitives move to `retro.css`, About/résumé rules move to `internal-pages.css`, and homepage/card/dialog/wordmark rules move to `home.css`.
- [ ] Change the homepage layout media query to `max-width: 767px`; retain brand-specific 500px and small-control 420px queries.
- [ ] Remove `--retro-link`, `data-token-kind`, `data-retro-page-content`, `retro-home-welcome-frame`, and the redundant punctuation-margin rule; update tests to target semantic/current hooks.
- [ ] Run focused unit/accessibility tests, the breakpoint test, lint, and full visual suite; expect no approved-baseline changes.
- [ ] Commit as `refactor: clarify retro stylesheet ownership`.

### Task 3: Move wordmark contracts into the browser

**Files:**
- Delete: `src/test/wordmarkStyles.test.ts`
- Modify: `tests/visual/retro-pages.spec.ts`

**Interfaces:**
- Produces: Playwright assertions for the `.ift-wordmark` computed font family, weight, style, size, line height, letter spacing, color, shadow, display, text decoration, accessible name, URL, and three-line punctuation-preserving copy in desktop/mobile projects.
- Consumes: the CSS import structure from Task 2.

- [ ] Add computed-style browser assertions while the source-reading unit test still exists; temporarily alter one expected value to confirm the Playwright assertion detects a mismatch, then restore the specification value.
- [ ] Delete the source-string test after browser coverage is green.
- [ ] Run the focused Playwright test, full unit suite, lint, and full visual suite; expect all checks to pass with one fewer unit-test file.
- [ ] Commit as `test: verify wordmark styles in browser`.

### Task 4: Delete approved artifacts and verify the release tree

**Files:**
- Delete untracked paths listed under the spec's `Deletion scope`.
- Preserve: `docs/handoff/2026-08-22-ifitstrue-dev-start-page-builder.md`
- Modify only if final verification exposes a defect.

**Interfaces:**
- Consumes: completed Tasks 1–3.
- Produces: a clean tracked implementation with approved local artifacts permanently removed.

- [ ] Resolve and print every approved deletion target immediately before deletion; confirm no target is empty, broad, or outside the repository.
- [ ] Permanently delete only those exact untracked paths and report that they are not recoverable through Git.
- [ ] Run `npm test`, `npm run lint`, `npm run test:visual`, and `npm run build -- --webpack`; expect every check to pass.
- [ ] Run `git diff --check`, inspect the complete branch diff, confirm the tracked handoff remains, and confirm the deleted untracked paths no longer appear in `git status`.
- [ ] Commit any verification-only fixes with a focused message; untracked deletions require no commit.
