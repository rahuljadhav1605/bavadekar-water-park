# Bavadekar Water Park — Project Documentation

## Overview

Bavadekar Water Park is a bilingual, responsive water park website built as a standalone Angular application. It presents park attractions, ticket packages, visitor information, booking workflows, and a separate administrator experience.

The public website supports English and Marathi. The admin application runs separately on port `4300` and uses Supabase authentication and database access.

## Repositories and Folders

- Public website: `c:\Water_Park`
- Separate admin application: `c:\Bavadekar-Admin`
- Public documentation: `docs/PROJECT_DOCUMENTATION.md`

## Public Website

### Technology Stack

- Angular 20.3.36
- Angular Standalone Components
- TypeScript 5.8.3
- SCSS
- Angular Forms
- Supabase JavaScript Client 2.57.4
- RxJS 7.8.2
- Zone.js 0.15.1
- Angular CLI 20.3.43

### Core Features

- Responsive public landing page
- English and Marathi language switching
- Persistent language preference in browser storage
- Slide carousel with navigation controls and reduced-motion support
- Mobile navigation drawer
- Park rides and attraction page
- Ticket, package, school trip, and half-day package pages
- Package detail dialogs
- Two-step booking workflow
- Visit date, guest, adult, child, category, and name validation
- Package-based pricing calculations
- Offline and online payment modes
- UPI link and QR code display
- Optional payment screenshot attachment
- WhatsApp sharing and a global Chat with Us button
- Google Maps location embed
- Supabase booking submission and screenshot upload

### Public Booking Flow

1. The visitor selects a package.
2. Step 1 collects visit date, guest details, category, name, phone, and email.
3. Step 2 collects payment mode.
4. Online payment shows UPI details and a QR code.
5. The visitor may attach a payment screenshot or share proof through WhatsApp.
6. The booking is submitted to Supabase.
7. The success page shows the generated booking ID.

## Admin Application

### Technology Stack

- Angular 20.3.36
- Angular Standalone Components
- TypeScript 5.8.3
- SCSS
- Angular Forms
- Supabase JavaScript Client 2.57.4
- Supabase Authentication
- Supabase PostgreSQL
- Supabase Storage

### Admin Features

- Separate application URL on port `4300`
- Supabase email/password login
- Protected booking dashboard
- Booking statistics
- Search by booking ID, name, phone, or package
- Status filtering
- Booking status updates
- Payment mode visibility
- Payment screenshot links
- Responsive desktop, tablet, and mobile table layout

## Supabase Configuration

The public app configuration is in:

```text
src/app/environment.ts
```

The admin app configuration is in:

```text
c:\Bavadekar-Admin\src\app\environment.ts
```

Use the Supabase project URL and publishable/anon key. Do not place the service-role key or database password in either Angular application.

## Supabase Database

Recommended table: `public.bookings`

Fields:

- `id` — database UUID
- `created_at` — submission timestamp
- `booking_id` — public booking reference
- `package_name`
- `visit_date`
- `full_name`
- `phone`
- `email`
- `guests`
- `adults`
- `children`
- `school_category`
- `payment_mode`
- `payment_status`
- `payment_screenshot_url`
- `total_amount`
- `status`

## Storage

Bucket: `payment-proofs`

Payment screenshots may be uploaded during online booking. Public screenshots should be limited to proof collection; stronger privacy rules can restrict access to authenticated administrators.

## Row-Level Security

Recommended policies:

- Public users may insert booking rows.
- Authenticated admin users may read booking rows.
- Authenticated admin users may update booking status.
- Public users should not read or update unrelated booking records.

## Setup SQL

The ready SQL is available at:

```text
c:\Bavadekar-Admin\src\app\setup.sql
```

Run it in the Supabase SQL Editor before testing real submissions or admin login.

## Running the Public App

```powershell
Set-Location C:\Water_Park
npm install
npm start
```

Default development URL:

```text
http://127.0.0.1:4200
```

Production build:

```powershell
npm run build
```

## Running the Admin App

```powershell
Set-Location C:\Bavadekar-Admin
npm install
npm start
```

Admin development URL:

```text
http://127.0.0.1:4300
```

Production build:

```powershell
npm run build
```

## Admin Account Setup

1. Open Supabase Authentication.
2. Open Users.
3. Create an admin email and password.
4. Open the admin app.
5. Sign in with those credentials.

## Main Source Areas

Public app:

- `src/app/app.component.ts` — application state and pages
- `src/app/app.component.scss` — component styling
- `src/app/translations.ts` — English and Marathi content
- `src/app/environment.ts` — Supabase configuration
- `src/assets/` — logo, QR code, and favicon assets

Admin app:

- `src/app/app.component.ts` — authentication and booking dashboard
- `src/app/app.component.scss` — admin layout and table styling
- `src/app/environment.ts` — Supabase configuration
- `src/app/setup.sql` — database and storage setup

## Security Notes

- Use only the publishable/anon Supabase key in Angular.
- Never commit database passwords or Supabase service-role keys.
- Enable email confirmation or disable public signups according to operational needs.
- Add server-side validation before public deployment.
- Add backup and retention policies for bookings and screenshots.
