# Emaar Vista

A cinematic real estate showcase SaaS concept built as a self-contained, responsive web application. It presents Emaar-inspired luxury residences with immersive room-by-room tours, property filtering, detailed residence views, and a lead capture enquiry flow.

## What's included

- **Cinematic hero** with full-screen photography, animated typography, live counters, and scroll prompts
- **Curated collections** with filterable residences (penthouse, villa, apartment)
- **Property detail modal** with imagery, specifications, pricing, and CTAs
- **360° room experience** — a guided cinematic room viewer with:
  - 5 rooms per residence
  - previous/next navigation
  - clickable room thumbnails
  - keyboard arrow controls
  - touch/swipe support on mobile
  - a live details panel for each room
- **Platform value section** for the SaaS angle (tours, lead capture, collections, responsive)
- **Enquiry form** with validation, success state, local persistence, and property preselection
- **Responsive design** from 1280px desktop down to 320px mobile
- **Accessibility considerations** — semantic landmarks, ARIA attributes, keyboard navigation, reduced-motion support

## Files

- `index.html` — markup and content
- `styles.css` — design system and responsive styles
- `app.js` — all interactive behavior and content data
- `README.md` — this file

## Run locally

No build step is required. Open `index.html` directly in a browser, or serve the folder:

```bash
cd emaar-vista
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Customisation

- **Properties and rooms:** edit the `PROPERTIES` object at the top of `app.js`.
- **Colours and typography:** edit the CSS variables in `:root` in `styles.css`.
- **Hero and imagery:** update the background URLs in `styles.css` and image URLs in `index.html`/`app.js`.
- **Form destination:** the demo currently saves enquiries to `localStorage` (`emaarVistaEnquiries`). Replace the `window.setTimeout` block in `initEnquiryForm` with a `fetch()` to your CRM or backend endpoint.

## Note

This is an independent concept showcase. It is not an official Emaar website. The photography is sourced from Unsplash and used for demonstration purposes.
