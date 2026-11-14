# Moin's Style Studio

React, Tailwind CSS, Motion and Lenis. The words, prices, photos and settings are managed in the admin panel ([Moinstyle-admin](https://github.com/thisalkekirideniya-ui/Moinstyle-admin)) and served by the API ([Moinstyle-backend](https://github.com/thisalkekirideniya-ui/Moinstyle-backend)).

    npm install
    npm run dev      # the website: http://localhost:5173
    npm run build    # production files in dist/

## Content

The site loads its content from the backend (`/api/content`); in development Vite forwards `/api` to the backend on port 4000. The built-in starting content lives in `src/data/defaultContent.js`, and the site falls back to it if the backend can't be reached.

## Before going live

Open the admin dashboard and work through the **Ready to go live** checklist: phone, WhatsApp, email, address, hours, social links, map, and genuine client reviews. Also:

1. Replace the stock photographs with the salon's own work, using **Media library** and then the relevant page.
2. Replace the sample prices in **Services & prices**.
3. Change the first-time admin password.
4. Run `npm start` behind HTTPS. It already sends every page route to the site, so links like `/about` open directly.

## Photographs

Built-in images in `public/images/` are stock photos from Unsplash, free to use under the Unsplash License. They do not show the salon, its team or its clients. Photos uploaded in the admin panel are saved in `admin/storage/uploads/` and resized automatically.
