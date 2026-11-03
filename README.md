# Moin's Style Studio

React, Tailwind CSS, Motion and Lenis.

    npm install
    npm run dev      # local site
    npm run build    # production files in dist/

## Before going live

1. Fill in every `TODO` in `src/data/site.js`: phone, WhatsApp, email, address, hours, social links and map.
2. Replace the stock photographs in `public/images/` with the salon's own work (see below).
3. Replace the sample prices in `src/data/content.js` with the real ones. Review the service lists and page wording too.
4. Replace the sample reviews in `feedback` in `src/data/content.js` with genuine client feedback, used with permission.
5. Configure the host to send all routes to `index.html`, so pages like `/about` open directly.

## Photographs

All images in `public/images/` are stock photos from Unsplash, free to use under the Unsplash License. They do not show the salon, its team or its clients.

Each photo needs two files: `name.webp` (1600px wide) and `name-800.webp` (800px wide). Keep the same names to swap a photo with no code changes.
