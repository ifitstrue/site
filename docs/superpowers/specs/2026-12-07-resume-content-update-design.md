# Resume Content Update Design

## Goal

Update the existing retro resume page with Andrew's new resume while preserving the page's current layout and behavior.

## Content sources

- Use `resume_and_pic/Andrew Hachten Resume - No Email or Phone.md` as the content source for the public web resume. Preserve its wording while adjusting Markdown structure to fit the existing retro layout.
- Use `resume_and_pic/Andrew Hachten Resume.pdf` as the exact downloadable PDF, including its email address and phone number.
- Do not use the headshot or sanitized PDF.
- Do not reference `resume_and_pic` from production code; it is a temporary source folder that Andrew will delete.

## Presentation and privacy

The current Markdown-driven retro document remains unchanged. The webpage must not expose an email address, phone number, `mailto:` link, or `tel:` link. The downloadable PDF intentionally retains the full contact information.

## Verification

Automated tests will confirm the new role, projects, privacy behavior, and PDF link. An exact file comparison will confirm the downloadable PDF matches its selected source. Unit tests, lint, visual tests, and a production build will protect the existing presentation and behavior.
