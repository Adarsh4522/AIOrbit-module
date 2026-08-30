# AIORBIT

A Next.js 16 (App Router) clone of the AIORBIT "Robots" leaderboard page.

## Stack

- **Framework:** Next.js 16.3.3 (App Router, Turbopack)
- **Language:** JavaScript / JSX
- **Styling:** plain CSS (`src/app/globals.css`)
- **Data/API:** Next.js API routes (`src/app/api/robots/route.js`,
  `src/app/api/robots/[slug]/route.js`), backed by an in-memory
  data source in `src/data/robots.js`
- **Module alias:** `@app/*` → `src/app/*`, `@/*` → `src/*` (see `jsconfig.json`)

## Project structure

```
src/
  app/
    api/
      robots/
        route.js              GET /api/robots            (list)
        [slug]/route.js        GET /api/robots/:slug      (single)
    robots/
      [slug]/page.js           /robots/:slug detail page
    globals.css
    layout.js
    page.js                    the leaderboard page (image 1)
  components/
    Header.js
    Hero.js
    TypeTabs.js
    CategoryRow.js
    RobotsTable.js
    Footer.js                  (image 2)
  data/
    robots.js
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the leaderboard. Click a robot row to
go to its detail page at `/robots/[slug]` (e.g. `/robots/spot`), which is
rendered server-side and fetches its data from `/api/robots/[slug]`.

## Notes

- The homepage (`src/app/page.js`) is a client component that fetches the
  robot list from `/api/robots` on mount, and supports client-side
  sorting/filtering via the "Sort by" select, the type tabs row, and the
  category pill row.
- The detail page (`src/app/robots/[slug]/page.js`) is a server component
  that calls the `/api/robots/[slug]` route internally on each request.
- Robot data currently lives in `src/data/robots.js` as a mock array;
  swap this out for a real database or CMS call without changing the
  route/page code.
