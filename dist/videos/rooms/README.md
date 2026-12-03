# Room videos

Put each room's video in this folder, for example:

- `room-01.mp4`
- `room-02.mp4`

Then add the matching path to that room in `src/data/rooms.ts`:

```ts
video: '/videos/rooms/room-01.mp4',
```

Use optimized MP4 (H.264) or WebM files. No video is currently supplied, so each detail page shows a graceful video placeholder until a real clip is added.
