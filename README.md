# Keroma

> **Kenyan Aroma**: browse home-cooked Kenyan meals until something looks right.

Deciding what to eat, for yourself or a whole family, is surprisingly tiring. Keroma is a gallery of everyday Kenyan meals you swipe through one at a time, with filters to narrow things down.

**Live app:** https://keroma.vercel.app (installable on your phone as an app)

## Screenshots

| Landing | Categories | Gallery |
|---|---|---|
| ![Landing](docs/screenshots/landing.png) | ![Categories](docs/screenshots/categories.png) | ![Gallery](docs/screenshots/gallery.png) |

## Features

- Swipe through full-screen meal photos by category: Breakfast, Lunch & Dinner, Snacks & Fruits, Smoothies
- Filters per category (Healthier, Light meals & salads, No meat), which reshuffle the order each time
- Accounts: sign up, log in, password reset by email
- A feedback form for testers
- Installable PWA with its own icon and full-screen mode
- Shuffled meals every session, so the order is always fresh

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React, Vite, React Router, vite-plugin-pwa |
| Backend | Flask, Flask-JWT-Extended, Flask-Limiter, Flask-CORS |
| Database | PostgreSQL (Neon) |
| Images | Cloudinary |
| Email | Brevo (password reset) |
| Hosting | Vercel (site), Render (API) |

## How it works

1. Meal photos are organised in local folders and uploaded to Cloudinary.
2. A script (`client/scripts/generateMeals.mjs`) reads the folders and the tag lists (`client/scripts/tags.mjs`) and writes an idempotent `server/db/seed.sql`.
3. The seed upserts meals into Postgres, keyed by image file name, so meal ids never change when content is added.
4. The Flask API serves meals and handles accounts; the React app loads meals once and filters and shuffles them in the browser.

## Design decisions

- **Stable keys and an idempotent seed:** adding meals is a repeatable, non-destructive step.
- **Tag system:** each filter is a tag with its own list; a new filter needs one list and one line of config.
- **Security:** passwords are hashed, login and sign-up are rate limited, password reset tokens are random, stored only as hashes, single use and expire after 30 minutes, and CORS is restricted to the site.
- **Separate dev and production databases** using database branching.

## Run it locally

Requirements: Node, Python 3.10+, a PostgreSQL database (for example a free Neon project).

```bash
# 1. API
cd server
python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env          # then fill in the values
psql "$DATABASE_URL" -f db/schema.sql      # brand-new database only
psql "$DATABASE_URL" -f db/migrations/002_feedback.sql
psql "$DATABASE_URL" -f db/users.sql
psql "$DATABASE_URL" -f db/password_resets.sql
psql "$DATABASE_URL" -f db/seed.sql
psql "$DATABASE_URL" -f db/migrations/004_favorites.sql
flask --app app run --debug

# 2. Website (in another terminal)
cd client
cp .env.example .env.development
npm install
npm run dev
```

## Project structure

```
client/   React app (pages, context, components, scripts for data generation)
server/   Flask API and database files (schema, migrations, seed)
```

## Roadmap

Favorites, share a meal to WhatsApp, a "surprise me" button, and a Pets section.