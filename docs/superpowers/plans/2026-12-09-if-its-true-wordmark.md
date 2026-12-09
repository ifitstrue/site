# If It's True Wordmark Update Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage If It's True wordmark typography with the supplied Lilita One design while preserving its existing live-text link and destination card.

**Architecture:** Extend the root `next/font/google` setup with one self-hosted Lilita One CSS variable, then consume that variable in the existing `.ift-wordmark` rule. Keep the component markup and link architecture intact.

**Tech Stack:** Next.js 16.4.6, React 19, TypeScript, CSS, Vitest, Playwright

**Spec:** `docs/superpowers/specs/2026-12-09-if-its-true-wordmark-design.md`

## Global Constraints

- Preserve the exact three-line copy `if`, `it’s`, `true.` with its curly apostrophe and final period.
- Preserve the accessible link name `If It's True` and destination `https://ifitstrue.dev/`.
- Use Lilita One Regular through `next/font/google`; do not add a runtime Google Fonts stylesheet.
- Preserve the existing destination card background and all unrelated card, copy, and Easter Egg behavior.

## Review Focus

- Font availability: the Next.js font import must compile and self-host successfully.
- Exact typography: desktop and mobile screenshots must show the specified size, line height, spacing, colors, and shadow.
- Copy fidelity: the curly apostrophe, final period, and three-line stacking must remain intact.
- Global-style isolation: adding the root font variable must not alter any element other than `.ift-wordmark`.
- Link behavior: the wordmark must remain keyboard-focusable and retain its accessible name and URL.

---

### Task 1: Update the live-text wordmark typography

**Files:**
- Existing coverage: `src/components/home/DestinationCard.test.tsx`
- Create: `src/test/wordmarkStyles.test.ts`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Modify: `tests/visual/retro-pages.spec.ts-snapshots/homepage-desktop-linux.png`
- Modify: `tests/visual/retro-pages.spec.ts-snapshots/homepage-mobile-linux.png`
- Modify: `tests/visual/retro-pages.spec.ts-snapshots/identity-dialog-desktop-linux.png`

**Interfaces:**
- Consumes: Existing `.ift-wordmark` anchor rendered by `DestinationCard`.
- Produces: Root CSS variable `--font-ift-wordmark` and the updated responsive wordmark presentation.

- [ ] **Step 1: Add the focused style-contract test**

Keep the existing component assertions for the exact URL, accessible name, `.ift-wordmark` class, and the text sequence `if`, `it’s`, `true.` separated by `<br>` elements. Add a focused test that reads `layout.tsx` and `globals.css` to require the `Lilita_One` import, `--font-ift-wordmark` hook, and exact desktop and mobile CSS values.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm test -- src/test/wordmarkStyles.test.ts`

Expected: FAIL because the test does not yet find the new `--font-ift-wordmark` root font hook.

- [ ] **Step 3: Add the self-hosted font and exact CSS**

Import and configure `Lilita_One` in `src/app/layout.tsx` with Latin subset, weight `400`, normal style, and variable `--font-ift-wordmark`; add its variable class to `<html>`. Update `.ift-wordmark` to the exact desktop values and its `max-width: 500px` rule to `44px`.

- [ ] **Step 4: Run focused and full verification**

Run the focused test, `npm test`, and `npm run lint`. Expect all checks to pass.

- [ ] **Step 5: Update and inspect visual baselines**

Run the homepage Playwright visual tests with snapshot updates. Inspect desktop and mobile images, then run the full visual suite.

- [ ] **Step 6: Verify the production build**

Run: `npm run build -- --webpack`

Expected: successful compilation, TypeScript check, and static generation.

- [ ] **Step 7: Commit**

Commit the font, CSS, tests, snapshots, spec, and plan together with message `style: update If It's True wordmark`.
