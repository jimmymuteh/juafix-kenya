# JuaFix Kenya

A mobile-first directory of solar installers, inverter and battery repair technicians, and solar equipment dealers in Kenya.

## What it does

- Search and filter listings by any of Kenya's 47 counties, service and EPRA class
- County pages such as `/county/turkana` and `/county/nakuru`, a county index at `/counties`, and a repair page at `/inverter-repair`
- Quote requests and business listing requests saved in the app database
- An owner view at `/admin` for quote leads and pending listings

## Starter data

Real starter listings live in `data/providers.json`. See `data/README.md` before adding a company. Do not invent phone numbers or EPRA licence numbers.

EPRA badges were checked against the live solar contractor register on 30 December 2026. Listings that were not on that register are marked unverified.

## Local run

```bash
npm install
npm run dev
```

Local data is stored in `.pglite/`. The published app uses its own Postgres database.

## Owner leads

`/admin` shows submitted quotes and pending listings. On each quote you can set the lead status, keep payment notes, and record up to 3 paid sales with the technician name, amount in KES, and M-Pesa code. Locally, the development preview can open that page. On a public deployment, open it with the `ADMIN_ACCESS_TOKEN` from the app secrets card.
