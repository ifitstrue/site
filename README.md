# My Personal Site

This is my personal site! Feel free to reuse any code you find.

## Getting it running locally

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm ci
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run start`: Starts the production server.
- `npm run test`: Runs tests.
- `npm run lint` checks for linting errors.
- `npm run test:visual` runs Chromium interaction and screenshot checks. Install the browser first with `npx playwright install --with-deps chromium`. Leave port 3100 free. The committed screenshots use Linux fonts, so review differences on Linux before updating them.

## Updating the résumé

Edit [content/resume.md](content/resume.md) for the web page. Use one H1 for the name, H2 for sections and H3 for jobs. Keep phone and email out of the web copy. Replace [the downloadable PDF](public/andrew-hachten-resume.pdf) separately. The PDF is public and can include contact details. Check both versions at `/resume` and review the desktop and mobile screenshots before committing intentional changes.
