# Resume Content Update Implementation Plan

1. Update the resume page tests to describe the new public content and privacy boundary.
2. Confirm the updated assertions fail against the old resume.
3. Port the sanitized Markdown into `content/resume.md`, preserving its wording while structuring roles and dates for the existing layout. Copy the original PDF into `public/andrew-hachten-resume.pdf` without editing it.
4. Verify byte-for-byte equality for the PDF and confirm contact details appear only there.
5. Run unit tests, lint, visual regression tests, and a production build; inspect changed resume screenshots if snapshots require an intentional update.
6. Request a fresh code review and address any concrete findings.
