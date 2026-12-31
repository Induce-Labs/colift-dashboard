# coLift

coLift is an all-in-one go-to-market (GTM) SaaS platform for marketing, outbound outreach across social channels, and landing page optimization.

The product helps teams attract traffic, improve conversions, grow revenue, and identify signals from prospects who fit their ideal customer profile (ICP).

## Product areas

- **Marketing and outbound** — Run marketing and outreach activities across social channels.
- **Landing page optimization** — Improve how landing pages turn visits into conversions.
- **ICP signals** — Identify signals from prospects who fit the target customer profile.

## Running locally

Requires Node.js 20.9 or later.

```
npm install
npm run dev
```

Then open http://localhost:4173.

The app runs on Next.js. The page logic is still plain JavaScript in `public/legacy/`, loaded by `components/LegacyDashboard.jsx`. Styles are in `styles/`.
