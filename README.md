# Bavadekar Water Park

A responsive single-page water park website built with Angular and TypeScript. It includes English and Marathi language support, a mobile-friendly navigation, attraction highlights, ticket tiers, and visitor information. The selected language is saved in the browser for the next visit.

## Run locally

1. Install Node.js (LTS) and npm.
2. From this project directory, install dependencies with `npm install`.
3. Start the development server with `npm start` and open the local address printed in the terminal.
4. Create a production build with `npm run build`.

The ticket buttons navigate to the dedicated booking page. Set `googleFormEmbedUrl` in `src/app/app.component.ts` to a Google Form embed URL such as `https://docs.google.com/forms/d/e/FORM_ID/viewform?embedded=true`; the responses will then be collected in that Google Form.
