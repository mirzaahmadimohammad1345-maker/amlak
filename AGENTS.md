# املاک افق (Horizon Properties) — development notes

Premium Persian real-estate marketing site: React 18 + TypeScript + Vite + Tailwind CSS, no backend.
Property content lives in `src/data/properties.ts` and `src/data/site.ts`; both are typed and can
be swapped for a database/API without touching the components.

The site is Persian and right-to-left: `<html lang="fa" dir="rtl">`. Keep every new string in
Persian and every new layout right-to-left.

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

## Persian / RTL conventions

- Typeface is Vazirmatn (`@fontsource-variable/vazirmatn`, imported in `src/main.tsx`) and is first
  in the `fontFamily.sans` stack.
- **Never add letter-spacing** (`tracking-*`) or `uppercase` to Persian text: the script is
  connected and tracking breaks the joins. Headline leading is looser than the Latin defaults
  (`src/index.css`).
- Use logical utilities for direction: `ms/me`, `ps/pe`, `start/end`, `text-start/text-end`,
  `border-s`, `md:first:border-s-0`. Keep physical `left-1/2 -translate-x-1/2` only for true
  horizontal centring.
- Forward-pointing icons are `ArrowLeft`/`ArrowUpLeft`/`ChevronLeft`; "back" is `ArrowRight`.
- Numbers use Persian digits through `src/lib/format.ts` (`faNumber`, `toFaDigits`). Phone numbers
  are rendered inside `<span dir="ltr">`; `tel:` links use the explicit `phoneHref` fields.
- The carousel track is RTL, so `scrollLeft` runs from `0` to `-max`; its next/previous math in
  `FeaturedCarousel.tsx` depends on that.
- Property `slug`s and filter keys stay Latin (they are URLs); only display copy is Persian.
