# Horizon Properties — development notes

Premium real-estate marketing site: React 18 + TypeScript + Vite + Tailwind CSS, no backend.
Property content lives in `src/data/properties.ts` and `src/data/site.ts`; both are typed and can
be swapped for a database/API without touching the components.

## Running it

```
docker compose -f docker-compose.base44.yml up -d --build
```

- The Vite dev server runs from the bind-mounted source at `/workspace` on container port 5173,
  published on host port 3000.
- Dependencies are installed into the `node_modules` named volume by the container's startup
  command (`npm ci`), so the lockfile in the checkout is authoritative. If you add a dependency,
  run `npm install` on the host to refresh `package-lock.json`; the container re-installs on its
  next start.
- Hot reload needs polling because the source is a bind mount: `CHOKIDAR_USEPOLLING=true` is set
  in the compose service.
- Vite's allowed-hosts check is satisfied through the platform-provided
  `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` variable, passed bare into the service environment.
  `server.host` is `true` in `vite.config.ts` so the dev server binds 0.0.0.0.

## Hero scroll video

`src/components/home/hero/ScrollHero.tsx` pins a `100svh` stage inside a `320vh` track and maps
scroll progress onto `video.currentTime` via `src/lib/useScrollScrub.ts` — the clip is never played,
never looped and never advances on its own. `Hero.tsx` swaps in `StaticHero` for
`prefers-reduced-motion` and when the clip fails to load.

The files in `public/video` are re-encoded from the master with a keyframe every 4 frames, no audio
track and `+faststart`. The supplied master had a **single keyframe for all 217 frames**, so every
seek decoded from frame 0 and scrubbing stuttered. Re-encode any replacement the same way:

```
ffmpeg -i master.mp4 -an -vf "scale=1168:768" -c:v libx264 -pix_fmt yuv420p \
  -g 4 -keyint_min 4 -sc_threshold 0 -crf 26 -maxrate 2900k -bufsize 5800k \
  -preset slow -movflags +faststart public/video/hero-scrub.mp4
```

## Checks

```
docker compose -f docker-compose.base44.yml exec -T web npx tsc --noEmit
```

## Conventions worth knowing

- Design tokens (navy/ivory/champagne/ink/muted/surface) and the reusable `btn-*`, `field`,
  `eyebrow`, `display-*`, `reveal` classes are defined in `tailwind.config.js` and
  `src/index.css`. Use them instead of one-off colours.
- Property cards are one component (`src/components/property/PropertyCard.tsx`) with two
  variants: `overlay` (homepage carousel) and `panel` (listing grids).
- Favourites persist in `localStorage` via `src/lib/favorites.ts`; enquiries are stored under
  `horizon:inquiries`, newsletter signups under `horizon:newsletter`.
- Filtering/sorting logic lives in `src/lib/properties.ts` and is driven by URL search params on
  `/properties`.
