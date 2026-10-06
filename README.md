# New Visuals

Photography & film studio website: React, React Router, Tailwind CSS and Lucide icons, built with Vite.

## Run it

```
npm install
npm run dev        # local site at http://localhost:5173
npm run build      # production build in dist/
npm run format     # tidy all code with Prettier
```

Deploys to Vercel as-is (`vercel.json` makes page URLs like `/about` work on refresh).

## Pages

| URL             | File                            |
| --------------- | ------------------------------- |
| `/`             | `src/pages/Home.jsx`            |
| `/about`        | `src/pages/About.jsx`           |
| `/contact`      | `src/pages/Contact.jsx`         |
| `/privacy`      | `src/pages/legal/Privacy.jsx`   |
| `/cookies`      | `src/pages/legal/Cookies.jsx`   |
| `/terms`        | `src/pages/legal/Terms.jsx`     |
| `/legal-notice` | `src/pages/legal/LegalNotice.jsx` |

## Where things are

- `src/config/site.js`: business details (email, phone, address, VAT…) used everywhere
- `src/components/layout/`: header, footer, cookie banner
- `src/components/home/`: hero, intro, portfolio and contact sections of the home page
- `src/components/`: shared pieces (contact form, page banner, photo collage…)
- `src/lib/consent.jsx`: cookie consent; check `useConsent().consent?.analytics` before loading any tracking script
- `src/data.js`: the three disciplines (Business, Weddings, Family)
- `src/assets/photos/`: photos (swap files, keep the names); order is set in `src/assets/index.js`
- `src/index.css`: colours (`--acc` is the #723636 accent), fonts and legal-page styles
- `public/hero.mp4` + `poster.jpg`: hero video and its first frame

## To do before launch

- Fill in every `[bracketed]` value in `src/config/site.js` and the legal pages, then have the legal texts checked.
- Connect the contact form to an email service (Formspree, EmailJS or your own API) in `src/components/ContactForm.jsx`.
- Add your Instagram and Facebook profile URLs in `src/config/site.js`.
- Replace the placeholder copy on the About and Contact pages.
- If your domain isn't newvisualsfotografie.be, update `public/robots.txt` and `public/sitemap.xml`.
