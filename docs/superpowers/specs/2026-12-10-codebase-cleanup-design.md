# Personal Site Codebase Cleanup Design

## Intent

Tighten the existing personal-site architecture without redesigning it or introducing abstractions that are disproportionate to a three-page site. Remove confirmed legacy hooks and local artifacts, establish one source of truth for homepage destinations and the identity Easter Egg, clarify stylesheet ownership, and test brand typography through the browser rather than source-string inspection.

## Goals

- Preserve every approved page, piece of copy, link, brand treatment, interaction, and accessibility behavior.
- Keep the existing retro component primitives; they are appropriately scoped and already reused by the pages that share their semantics.
- Make each destination's URL and identity word part of one canonical destination record.
- Make the overlap utility independent of homepage component types and duplicate destination-key lists.
- Use `768px` as the shared threshold for the homepage's single-column layout and desktop-only Easter Egg.
- Split the 657-line stylesheet into files owned by global foundations, shared retro primitives, internal pages, and the homepage.
- Replace source-string wordmark tests with Playwright assertions against computed browser styles at desktop and mobile widths.
- Remove confirmed unused attributes, class hooks, CSS rules, and variables.
- Permanently delete the explicitly approved untracked historical/mockup folders, transferred NYT bundle, old résumé source folder, duplicate root Sleeping Stone SVG, and `.superpowers` brainstorm scratch files.

## Non-goals

- Do not redesign the site.
- Do not combine the three distinct brand wordmarks into a generic component.
- Do not create a generic internal-page component, polymorphic panel system, class-name utility, or new dependency.
- Do not change the tracked `docs/handoff/2026-08-22-ifitstrue-dev-start-page-builder.md` file; it was not part of the approved untracked-file deletion.
- Do not alter redirect behavior or consolidate external URLs across unrelated concerns such as résumé prose and redirect configuration.

## Selected approach

Use a targeted consolidation:

1. Extend each `HOME_DESTINATIONS` record with its identity word and use `destination.href` for every preview and Visit link.
2. Derive `DestinationKey`, destination refs, target-word mapping, and overlap checks from the destination records. Refactor the pure overlap helper to accept numeric overlap values rather than importing homepage component types.
3. Change the homepage layout breakpoint from `740px` to `768px`, matching the existing JavaScript desktop query.
4. Keep `globals.css` for reset/root accessibility styles; import `retro.css`, `internal-pages.css`, and `home.css` from the root layout in dependency order.
5. Move exact wordmark style assertions into Playwright using `getComputedStyle()` at the existing desktop and mobile projects; remove the source-reading unit test.
6. Remove only confirmed dead production hooks: `--retro-link`, `data-token-kind`, `data-retro-page-content`, `retro-home-welcome-frame`, and the redundant punctuation-margin rule.

## Alternatives considered

- **Minimal dead-code deletion only:** lowest risk, but leaves the actual sources-of-truth and stylesheet-ownership problems identified by the audit.
- **Targeted consolidation (selected):** resolves the concrete maintenance issues while preserving the site's existing architecture and design.
- **Full design-system/component rewrite:** could produce stronger isolation, but adds APIs and indirection that this site's size does not justify.

## Deletion scope

The following untracked paths are approved for permanent deletion and are not recoverable through Git:

- `.superpowers/`
- `docs/handoff/if-its-true-nyt-hints-bundle-readme.md`
- `docs/handoff/if-its-true-nyt-hints-bundle.tar.gz`
- `docs/handoff/if-its-true-nyt-hints.md`
- `docs/handoff/personal-retro-mockup/`
- `docs/handoff/personal-site-retro/`
- `docs/resume/`
- `ss primary logo.svg`

## Verification

- Unit tests cover destination data, derived identity mapping, generic overlap behavior, draggable text, dialogs, redirects, pages, and accessibility structure.
- Playwright checks the exact computed If It's True typography at both viewport classes, then verifies every approved screenshot.
- Lint and a production build protect module boundaries and Next.js behavior.
- `git status` confirms the approved artifacts are gone and unrelated tracked content remains untouched.
