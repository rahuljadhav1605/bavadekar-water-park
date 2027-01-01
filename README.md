# Bavadekar Water Park

A responsive single-page water park website built with Angular and TypeScript. It includes English and Marathi language support, a mobile-friendly navigation, attraction highlights, ticket tiers, and visitor information. The selected language is saved in the browser for the next visit.

## Run locally

1. Install Node.js (LTS) and npm.
2. From this project directory, install dependencies with `npm install`.
3. Start the development server with `npm start` and open the local address printed in the terminal.
4. Create a production build with `npm run build`.

The ticket buttons navigate to a dedicated two-step booking page with guest details, package-aware pricing, offline/online payment choices, UPI payment support, optional screenshot attachment, and a booking confirmation ID.

## Project Documentation

Complete project, technology, architecture, Supabase, setup, and run documentation:

- [Project Documentation](docs/PROJECT_DOCUMENTATION.md)

## Separate Admin App

A separate Angular admin application is stored outside this public repository at `c:\Bavadekar-Admin`. It uses Supabase authentication and displays booking records, payment modes, statuses, and screenshot links.

```powershell
Set-Location C:\Bavadekar-Admin
npm install
npm start
```

The admin app runs on `http://127.0.0.1:4300`. Supabase setup SQL is available in `src/app/setup.sql`.
