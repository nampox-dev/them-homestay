# Thềm Homestay — CLS stabilization notes

This update is intentionally scoped to layout stability. It preserves the existing design system, typography, colors, room cards, image crossfades, GSAP reveal effects, Lenis smooth scrolling, and the three-slide editorial storytelling sequence.

## Main change

The desktop storytelling section previously used `ScrollTrigger` with `pin: true` and `pinSpacing: true`. ScrollTrigger inserts a pin spacer when JavaScript initializes. That spacer can change document flow after the browser's first paint and is a strong candidate for the reported CLS cluster.

The updated implementation reserves the same scroll distance in CSS before first paint (`.story-pin`) and uses a viewport-height `position: sticky` stage (`.story-slides`). GSAP still scrubs the same slide timeline over 2,300px, but no longer inserts a late pin spacer. The visual stage remains sticky while the image and copy transitions continue.

## Supporting changes

- Preload the hero image and mark it high priority.
- Add intrinsic `width`/`height` to major images and decode non-critical images asynchronously.
- Lazy-load below-the-fold images; their parent frames already have fixed dimensions.
- Refresh ScrollTrigger measurements after fonts and page assets are ready. This does not alter layout because the scroll track and media frames are reserved in CSS.
- Keep mobile storytelling in its existing stacked, non-pinned layout.

## Files changed

- `src/App.tsx`
- `src/styles/global.css`
- `index.html`

## Validation

The source archive was inspected and the edits were checked for matching source patterns. A full Vite production build could not be run in this environment because npm dependencies were not available locally and package installation timed out. Run `npm run build` in the project's Docker container after applying the patch.
