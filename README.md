# Smart Engineer Solar Wala

A frontend-only solar company website built with React, Vite, Tailwind CSS, React Router DOM, and Lucide React.

## Start locally

1. Install Node.js (LTS).
2. Run `npm install`.
3. Run `npm run dev` and open the local address printed by Vite.
4. Run `npm run build` to create a production build.

## Project structure

- `src/components/` contains the shared brand mark, site layout, contact actions, and reusable cards/section UI.
- `src/pages/` contains the route-level page components.
- `src/data.js` contains static company, contact, service, brand, and gallery data.
- `src/index.css` contains only Tailwind's base, components, and utilities initialization.

## Company assets

An optimized logo copy is available at `public/images/smart.jpeg` for the footer, About section, contact popup, loader, and favicon. The original `smart.jpeg` remains the source image and is still used in the navbar and print estimates. Add the advertisement poster as `public/images/company-poster.jpg` if needed. Replace remote sample photography with approved company/royalty-free images as needed. Gallery sample images are illustrative and are not represented as completed company projects.

## Routes

- `/` Home
- `/about` About
- `/solar-brands` Solar brands directory
- `/solar-brands/:slug` Brand detail
- `/services` Services
- `/gallery` Gallery
- `/contact` Contact

Netlify serves the Vite production build from `dist`. The `public/_redirects` SPA fallback keeps these routes available when opened directly or refreshed.
