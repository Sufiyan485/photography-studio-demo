# Your Studio

Five main pages, an album index and six individual albums for one photography studio. The site uses plain HTML, CSS and JavaScript. Node.js runs the templates at build time. Sharp prepares responsive WebP images. No framework, database, API keys or server runtime are required by the finished site.

## Preview

The build generates the ready-to-use site in `dist/`. For local development, use Node.js 22.12 or later. Run these commands in the project root.

```sh
npm ci
npm run dev
```

Open [the local preview](http://127.0.0.1:4173/). Stop it with Ctrl+C. Set the PORT environment variable to change the port. On Windows you can use `npm.cmd` if PowerShell blocks `npm.ps1`.

- `npm run build` generates all pages and image sizes in `dist/`.
- `npm start` serves the last build on the local machine.
- `npm test` checks the generated pages, links, image references and prices.

After an edit run `npm run build` again, then refresh the open browser. The server does not watch source files.

## Personalise

Edit **src/studio.mjs** for the studio name, photographer, city, contact information, booking season, statistics, service areas, biography, gallery descriptions, testimonials, FAQs, prices, extras, advance and page metadata. Prices are integers in rupees. The same service records populate the hero, filters, pricing cards and enquiry options. Keep the six service IDs stable because links and icons use them.

Put replacements in **images/** using the existing descriptive WebP filenames, or change the stems in the config and update the cover and featured references to match. Use simple lowercase filenames with hyphens. Update alt text and captions. A high-resolution image with subjects near the middle works well for the responsive hero. The build creates smaller versions, strips metadata and caps width at 1600 pixels. Check the mobile and desktop crops with the new photos.

The supplied photos, figures, reviews, prices and contact details are illustrative. Replace all demo material with authorised client content before a public launch. Email and Instagram open local previews while `studio.previewContacts` is true. After verifying both replacements, set it to false and rebuild to enable the real links.

### Walk through the demo

- Home opens with a mixed portfolio. The hero cycles every eight seconds while visible. Hover, keyboard focus and touch pause rotation. The next photo replaces the current one once it has decoded. Selecting a shoot type or an arrow keeps that choice and updates the featured album, package order, review and booking links. Open Home from the navigation to restart the tour. On a web server, share a selection with a URL such as `index.html?shoot=baby`.
- Edit `studio.heroSeconds` and `studio.slideshowSeconds` in `src/studio.mjs` to change the timings. Use positive numbers. The `related` lists set the two additional packages for each selection.
- Choose **Slideshow** above the featured photos or on an album page. In Gallery, open any photo and choose **Play slideshow**. The presentation advances every five seconds within the current selection. Move the pointer or tap the photo to reveal the controls. Use Escape or the close icon to exit. Browsers without fullscreen support use the full viewport.
- Statistics count up when they enter view. With reduced motion enabled, the hero stays still, statistics show their final values and photos change without animation. Visitors can still explicitly start a slideshow.
- In **From our clients**, use the arrows, keyboard or a horizontal swipe. Each review links to an album. Keep `reviewPhotos` in the same order as `studio.testimonials`.
- Open **View album** in a review, then **All albums** for the collection. Each entry in `albums` builds a shareable page named `album-<slug>.html`. The first filename sets the cover. Use only stems registered in `photos`.
- In Packages, **Build your package** starts a new estimate. **Customise package** starts with that card’s base service. Choose extra hours, an additional photographer or a printed album. An additional photographer is on top of the crew included in the starting price. Edit the rates, hour limit and advance percentage in the studio config. Keep the add-on IDs stable.
- **Enquire about this package** opens the summary on Contact. **Edit package** restores the choices. Only service and extra options are in the URL. Totals are always calculated from the configured prices. Changing the shoot on Contact hides a mismatched estimate.

### Contact behaviour

- The demo validates the form locally and clears it on success. It does not send email, store submissions or reserve a date. Connect a server endpoint and validate on the server before accepting real enquiries. Only show real confirmation after a successful response.
- With the masked phone number, the WhatsApp control previews the message and offers the WhatsApp chat chooser. Set `studio.phone` to an international number with country code to open the intended conversation directly. The message includes the selected shoot type or itemised package. No personal details entered in the form are passed to WhatsApp.
- The WhatsApp shortcut floats at bottom right except on Contact, where the inline chat button opens the same preview.
- The viewer supports swipe, arrow keys, thumbnails and Escape. Pinch or double-tap to inspect a detail, then drag to pan. Tap the magnifier to reset. The slideshow holds the photo while zoomed. Links navigate immediately. Incoming content fades in and moves up 5 px over 200 ms while the header and home photo stay steady. Motion follows the device’s reduced-motion preference.

### WhatsApp and social previews

Each page includes its own Open Graph title and description. The homepage uses the first service’s cover image. About uses the photographer portrait and each album uses its first photo. The build generates 1200 × 630 JPEGs in `dist/images/`.

Cloudflare Pages provides `CF_PAGES_URL` during Git builds. If you have a permanent custom domain or use another host, set `studio.siteUrl` in `src/studio.mjs` to the complete public HTTPS address and rebuild. The optional `SITE_URL` environment variable takes priority. Without a public base, local builds use relative images for offline preview. Deploy before testing a link in WhatsApp. Preview caching and display depend on the receiving app.

## Deploy from GitHub to Cloudflare Pages

1. Push this project to a GitHub repository with `main` as its default branch. A private repository works. Keep `package.json`, `package-lock.json`, `.nvmrc`, `images/`, `src/` and `scripts/` at the repository root.
2. Open **Workers & Pages** in the [Cloudflare dashboard](https://dash.cloudflare.com/). Choose **Create application**, continue to **Pages** and select **Import an existing Git repository**.
3. Connect GitHub, grant access to the studio repository only and select it. If a previous Pages project used Direct Upload, create a new Git-connected project.
4. Select production branch `main` and framework preset **None**. Leave the root directory blank. Set the build command to `npm run build && npm test` and the build output directory to `dist`. Cloudflare installs the dependencies. Keep optional and development packages enabled for Sharp.
5. Choose **Save and Deploy**. Once the deployment succeeds, open the production `pages.dev` URL and check the gallery, package calculator and demo enquiry. The site is publicly accessible even when the repository is private.

Push changes to `main` to update the same public link. Cloudflare builds and tests the site before publishing. The generated `dist/` folder, local dependencies, archives and scratch files stay out of Git. No GitHub Actions workflow or Cloudflare API token is needed.

See [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) for the dashboard steps.

## Other static hosts

1. Run `npm ci`, `npm run build` and `npm test` in the project folder.
2. Upload **the contents of dist/** to your hosting web root or desired subfolder. If using the site ZIP, extract it there. Keep all 12 HTML files alongside `assets/` and `images/`.
3. For a Git-based deployment use the project root, build command `npm run build`, and publish directory `dist`. Keep Node.js and optional native dependencies available during the build.
4. Use HTTPS and keep direct HTML routes enabled. All local links are relative. No catch-all rewrite is needed. Test the hosted gallery, menu and contact page before sharing. A localhost link is only visible on the computer running the preview.

## Project layout

- `src/pages.mjs` generates the page sections.
- `src/components/shared.mjs` generates the document shell, navigation, footer, dialogs and shared elements.
- `src/components/features.mjs` renders the album pages, reviews and package builder.
- `src/assets/quote.js` computes the estimate and the booking advance from the shared pricing data.
- `src/components/icons.mjs` contains the inline line icons.
- `src/assets/style.css` contains shared tokens, component styles and responsive rules.
- `src/assets/app.js` handles shoot changes, navigation, filtering, viewer, contact and motion.
- `src/assets/gestures.js` handles swipe, pinch, zoom and pan within the photo viewer.
- `src/assets/` also holds the brand mark and local Sora and Plus Jakarta Sans fonts with licences.
- `scripts/` contains the static builder, preview server and verification script.
- `dist/` contains generated files. Make changes in source and rebuild.

