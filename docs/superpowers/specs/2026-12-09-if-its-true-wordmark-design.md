# If It's True Wordmark Update Design

## Intent

Update the If It's True homepage destination card to match the project's new wordmark while preserving the personal site's current retro card and interaction design.

## Requirements

- Keep the wordmark as accessible live HTML linked to `https://ifitstrue.dev/`, with the accessible name `If It's True`.
- Keep the lowercase three-line copy exactly as `if`, `it’s`, and `true.`, including the curly apostrophe and final period.
- Load Lilita One Regular through `next/font/google` so Next.js self-hosts it without a runtime Google request.
- Use desktop typography of `57px/0.83`, `-1.4px` letter spacing, `#a52535` text, and a `2px 2px` `#e9ba3c` shadow.
- Use `44px` text at viewport widths of 500px or less.
- Preserve `5px 8px 10px 0` padding, no text decoration, and the existing `#f4efdf` destination-card background.
- Do not change the card layout, destination copy, Easter Egg behavior, or link behavior.

## Approaches

1. **Next.js self-hosted Google font (selected):** Add `Lilita_One` beside the existing `next/font/google` imports, expose it as a root CSS variable, and consume it in `.ift-wordmark`. This follows the existing font architecture and avoids runtime third-party requests.
2. **External Google Fonts stylesheet:** Smaller code change, but adds a runtime external dependency and bypasses Next.js font optimization.
3. **Local font asset:** Offers explicit asset ownership, but requires introducing and maintaining a font file that the repository does not currently contain.

## Verification

Update the component test to pin the three-line copy and font hook. Run the focused test red and green, then the full unit, lint, visual-regression, and production-build checks. Inspect the updated desktop and mobile homepage snapshots before accepting them.
