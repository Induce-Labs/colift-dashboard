# coLift

coLift is an all-in-one go-to-market (GTM) SaaS platform for marketing, outbound outreach across social channels, and landing page optimization.

The product helps teams attract traffic, improve conversions, grow revenue, and identify signals from prospects who fit their ideal customer profile (ICP).

## Product areas

- **Marketing and outbound** — Run marketing and outreach activities across social channels.
- **Landing page optimization** — Improve how landing pages turn visits into conversions.
- **ICP signals** — Identify signals from prospects who fit the target customer profile.

## Running locally

Requires Node.js 22.

```
npm install
npm run dev
```

Then open http://localhost:4173.

The app is React, TypeScript and Tailwind on the Next.js App Router. `/` is the workspace overview; each module has its own route, such as `/memory` or `/agents/seo`. Old hash links such as `/#seo` forward to them.

## Documentation

- [Architecture overview](docs/architecture/overview.md)
- [Domain boundaries](docs/architecture/domain-boundaries.md)
- [Authentication](docs/architecture/authentication.md)
- [Integrations](docs/architecture/integrations.md)
- [Contributing](docs/development/contributing.md)
- [Domain development guide](docs/development/domain-development-guide.md)
