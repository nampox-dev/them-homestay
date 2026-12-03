# Thềm Homestay

Frontend-only single-page landing page built with React, TypeScript, Vite, GSAP, ScrollTrigger and Lenis.

## Run with Docker

```powershell
docker compose up --build -d
```

Open http://localhost:5174

Stop:

```powershell
docker compose down
```

## Local development

```bash
npm install
npm run dev
```

## Room photo slideshows

Each room has its own `images` array in `src/data/rooms.ts`.
Add multiple image paths to that room's array and they will rotate independently every 2.6 seconds with a soft crossfade and a subtle zoom.

Example:

```ts
images: [
  '/images/rooms/room-01-01.webp',
  '/images/rooms/room-01-02.webp',
  '/images/rooms/room-01-03.webp',
],
```

Place local photos in `public/images/rooms/`. The slideshow pauses while the visitor hovers or focuses the room image, and resumes when they leave. It also avoids advancing while the browser tab is hidden.

Room names, descriptions, capacity and price labels are edited in the same `src/data/rooms.ts` file.

## Images

The first real Thềm living-room photo is used as the hero image:

`public/images/them-living-room-hero.webp`

Lifestyle photos are stored in `public/images/`. Other non-room visual assets can be replaced as additional real Thềm photos are provided.

## Room detail pages

The five room cards link to Vite routes such as `/rooms/room-01`. These are frontend-only routes; no backend or router service is required. Each detail page includes a price area, photo gallery with thumbnails/lightbox, room information, a video player slot, and an inquiry link back to the home page.

Edit `src/data/rooms.ts` to update each room. `priceLabel` is currently `Liên hệ` until the final room prices are confirmed. Add as many paths as needed to `images`. Optional factual fields are `roomSize`, `bed`, and `amenities`. Add a room video at `public/videos/rooms/` and set `video: '/videos/rooms/room-01.mp4'` in that room's data. See `public/videos/rooms/README.md`.

Direct room URLs work through Vite's SPA fallback, including inside the existing Docker Compose dev server.
