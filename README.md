# 🌍 Air Quality Monitoring System

A full-stack, production-ready air quality & weather dashboard built with Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, React Query, Chart.js, and Leaflet.

## Features

- 🔍 **City Search** — geocoding via OpenWeather Geocoding API with autocomplete
- 📊 **Real-time AQI Dashboard** — AQI, PM2.5, PM10, O₃, NO₂, CO, SO₂ from the WAQI API with color-coded severity badges
- 🌦 **Weather** — current conditions + 5-day forecast (temp, humidity, wind, pressure) via OpenWeather
- 📈 **AQI History Chart** — last 30 searches persisted to a database and rendered as a Chart.js line chart
- 🗺 **Interactive Map** — Leaflet + OpenStreetMap tiles with color-coded AQI markers (green/yellow/red) and popups
- 🔔 **Alerts** — configurable AQI threshold (saved in `localStorage`) triggers an in-app banner
- ⭐ **Favorites** — save favorite cities locally, no account needed
- 📱 **Fully responsive** — works great on mobile, tablet, and desktop
- 🔓 **No authentication** — public app, zero login friction

## Tech Stack

| Layer      | Technology                                              |
|------------|-----------------------------------------------------------|
| Frontend   | Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui |
| Data       | React Query (TanStack Query)                              |
| Charts     | Chart.js + react-chartjs-2                                 |
| Maps       | Leaflet + React-Leaflet + OpenStreetMap tiles (no Google Maps) |
| Backend    | Next.js API Routes                                         |
| Database   | Prisma ORM + SQLite (dev) — swappable to PostgreSQL         |
| Deployment | Vercel-ready                                                |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

The app **runs out of the box with the demo values already in `.env.example`** — no signup required to try it:

- `WAQI_API_TOKEN="demo"` uses WAQI's public demo token (limited set of demo stations; other cities automatically fall back to realistic simulated data so the UI is always fully functional).
- `OPENWEATHER_API_KEY="demo_key_replace_me"` triggers a built-in fallback: geocoding supports a curated list of ~14 major cities, and weather uses deterministic simulated data.

For full, unrestricted functionality, get free API keys and put them in `.env`:

- WAQI token: https://aqicn.org/data-platform/token/
- OpenWeather key: https://home.openweathermap.org/api_keys

### 3. Set up the database

```bash
npx prisma generate
npx prisma db push
```

This creates a local SQLite database at `prisma/dev.db`.

### 4. Run the dev server

```bash
npm run dev
```

Visit http://localhost:3000

## Switching to PostgreSQL for production

1. In `prisma/schema.prisma`, change:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. Set `DATABASE_URL` to your Postgres connection string (e.g. from Vercel Postgres, Supabase, Neon, or Railway).
3. Run `npx prisma db push` (or `prisma migrate deploy` in CI/CD).

## Deploying to Vercel

1. Push this repo to GitHub.
2. Import the project in Vercel.
3. Add environment variables in the Vercel dashboard (`DATABASE_URL`, `WAQI_API_TOKEN`, `OPENWEATHER_API_KEY`).
4. If using SQLite, note that Vercel's filesystem is ephemeral — use a managed Postgres database for production (see above).
5. Deploy 🚀

## Project Structure

```
src/
  app/
    api/
      aqi/route.ts        # WAQI proxy + demo fallback
      weather/route.ts    # OpenWeather proxy + demo fallback
      geocode/route.ts    # OpenWeather geocoding + demo fallback
      history/route.ts    # Prisma-backed search history (GET/POST)
    favorites/page.tsx    # Favorite cities (localStorage)
    map/page.tsx          # Leaflet map view
    page.tsx              # Main dashboard
    layout.tsx, globals.css
  components/              # UI + feature components (shadcn/ui in components/ui)
  hooks/                   # useAQI, useWeather, useFavorites, useAlertThreshold
  lib/                     # prisma client, aqi utils, api client, cn helper
  types/                   # shared TypeScript types
prisma/schema.prisma
```

## Notes on Demo Mode

Every external API call has a graceful fallback:
- If `WAQI_API_TOKEN` is unset/`demo` and a station isn't available, the AQI route returns deterministic **simulated** pollutant data (clearly labeled as simulated in the station name) so the UI never breaks.
- If `OPENWEATHER_API_KEY` is a placeholder, geocoding falls back to a small built-in city list, and weather falls back to deterministic simulated data.
- This means you can demo, screenshot, or grade the entire app with zero API keys, then flip in real keys later with no code changes.

## License

MIT — free to use and modify.
