# Mobile responsive update

This update is intentionally limited to responsive sizing rules in `src/styles/global.css`.
It does not change colors, typefaces, image sources, content, desktop layout, GSAP timelines,
Lenis configuration, pinned storytelling, or room slideshow timing.

## What changed

- Explicitly constrain `html`, `body`, `#root`, and the app root to the available width.
- Set `min-width: 0` on page, section, grid, and flex layout containers so intrinsic content
  cannot force a wider layout viewport.
- Keep mobile hero copy within the viewport.
- Make room metadata wrap safely on narrow screens.
- Keep room detail gallery, thumbnails, facts, and footer content inside the mobile width.
- Do not use `overflow-x: hidden` as a blanket workaround.

## Manual device checks after deploy

Test at 320, 360, 375, 390, 402, and 430 CSS-pixel widths:

1. On the home page, verify the header and hero reach both viewport edges with no blank strip.
2. Scroll through storytelling and confirm all three slides appear in order on mobile.
3. Verify the five room cards fit the viewport and each slideshow still advances.
4. Open `/rooms/room-01` and verify the gallery thumbnails scroll horizontally inside their own row.
5. Check the booking form and footer for horizontal scrolling.
6. Confirm desktop at 1280px and 1440px is visually unchanged.

A browser-based device run is still required to certify real iOS Safari behavior. The uploaded
archive did not include installed npm dependencies, and dependency installation was unavailable
in this environment, so no successful production build or live iPhone emulation is claimed here.
