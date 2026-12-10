# VBJGK

A React and Material UI starter for Vara-Bjertorp Golfklubb.

## Getting started

Install dependencies with `npm install`, then start the development server with `npm run dev`.

- `npm run build` type-checks and builds the site.
- `npm run lint` checks the source.
- `npm run format` formats files; `npm run format:check` checks formatting.

The site's palette, typography and Material UI component defaults are defined in `src/theme.ts`. The colors are a starting point and can be changed there.

Use `ImageSection` from `src/components/ImageSection.tsx` for a section with white text over a decorative background image. Place it outside a width-limited container to make the image full-width; its text is contained automatically. Its dark overlay keeps the text readable even over light images.

Routes are defined in `src/App.tsx` using React Router. The production host must serve `index.html` for application routes so direct visits and page refreshes work.

The Studio page is at `/studio`. Its opening hours, prices, booking, conference and membership text are placeholders in `src/pages/StudioPage.tsx`. The studio and Falcon image areas are placeholders until suitable images are available.
