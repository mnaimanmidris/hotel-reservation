This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# Hotel Reservation System

A web-based reservation system for small hotels and homestays in Malaysia. Guests and
customers search rooms, book and pay online. Hotel management runs rooms, bookings,
cancellations, promo codes and reports. Final Year Project (CSP650), UiTM. Built to be
copied and adjusted for each hotel.

## Features
- Search by dates and guests, per-night availability, automatic room count
- Booking and payment with Stripe Checkout (MYR) and automatic refunds
- Guest booking without an account, and customer accounts
- Change dates and cancel (free window, or hotel approval)
- Reviews and hybrid-filtering hotel recommendations
- Promo codes and member discount
- Management: rooms and photos, bookings, reports (PDF, Excel), branding and booking rules
- Installable on a phone, light and dark mode

## Tech stack
Next.js 16, React 19, TypeScript, Tailwind CSS 4, Supabase (Auth, PostgreSQL with
row-level security, Storage), Stripe, Resend, Vercel. Recommendation scores are trained
offline in Python and the website only reads the stored results.

## Getting started
Requires Node.js 20.9 or newer.

1. npm install
2. Create .env.local with these names (never commit it):
   NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY,
   STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, RESEND_API_KEY, SITE_URL (http://localhost:3000)
3. Create a Supabase project and run database/schema.sql in the SQL Editor. Turn on
   Confirm email in Auth.
4. Optional: import hotels, hotel_overall and hotel_scores for recommendations.
5. Stripe (test mode): add a webhook for /api/stripe/webhook with the events
   checkout.session.completed, checkout.session.async_payment_succeeded and
   checkout.session.expired. Locally: stripe listen --forward-to localhost:3000/api/stripe/webhook
6. npm run dev

Other scripts: npm run build, npm run lint.

## Hotel accounts
Register a normal account, then in the Supabase SQL Editor set users.role to
hotel_management and insert a hotels row whose user_id is that account.

## Structure
app/ (pages and server actions), components/, lib/ (business rules), database/schema.sql

## Status
Prototype. Known limits: recommendations cover 30 Kuala Lumpur hotels, one management
login per hotel, no automated tests.