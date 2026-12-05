# SEO HTML rendering for Thềm Homestay

The homepage already had an `<h1>` in `src/App.tsx`, but the original build sent an empty `<div id="root"></div>` to the browser. React added the page content only after JavaScript ran, so URL inspection tools could report that the page had no H1.

This update prerenders the homepage and each room detail page to HTML during the production build. The browser then hydrates the existing HTML instead of replacing it.

## Build and deploy

From the project folder:

```bash
npm install
npm run build
```

Deploy the generated **`dist/` folder** to Cloudflare Pages (not the source folder).

The build creates:

- `dist/index.html`
- `dist/rooms/room-01/index.html`
- `dist/rooms/room-02/index.html`
- `dist/rooms/room-03/index.html`
- `dist/rooms/room-04/index.html`
- `dist/rooms/room-05/index.html`

The room pages receive their own title, meta description, Open Graph title/description, canonical URL, and rendered H1.

## Verify before deploying

Open `dist/index.html` in a text editor and search for `<h1`. It should contain the rendered homepage heading, not just an empty root div. Check each `dist/rooms/*/index.html` the same way.

After deployment, open `https://themhomestay.com/` and use **View page source** (not just the Elements panel). Search for `<h1`. Bing Webmaster Tools can then inspect the H1 from the initial HTML response.
