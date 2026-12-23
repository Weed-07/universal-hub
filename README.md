# Universal Hub — One-Page Business Website Template

A clean, mobile-first, single-page website template you can customize for **any** business in under 2 minutes.  
No frameworks, no build step — just vanilla HTML, CSS, and JavaScript.

## What's included

```
universal-hub/
├── index.html   # The page structure (you usually don't need to edit this)
├── styles.css   # Styles (theme colors are driven by config.js)
├── config.js    # ⭐ THE ONLY FILE YOU NEED TO EDIT
├── script.js    # Renders the page from config.js
└── README.md    # This file
```

## Quick start (customize in under 2 minutes)

1. Open `config.js` in any text editor.
2. Update the basics:
   - `businessName` — your business name
   - `category` — e.g. `Restaurant`, `Plumber`, `Tutor`, `Freelancer`, `Shop`, `Clinic`
   - `tagline` — a short, memorable line
   - `description` — a sentence or two about what you do
   - `themeColor` — your brand color (any CSS color like `#1a73e8`, `rgb(...)`, or `hsl(...)`)
3. Set your primary action:
   - `primaryActionLabel` — e.g. `"Book on WhatsApp"`, `"Get a Quote"`, `"Order Now"`, `"Hire Me"`
   - `whatsappNumber` — international format, **no `+` sign**, no spaces (example: `15551234567`)
   - `whatsappMessage` — the prefilled message customers will send
4. Add your contact details: `phoneNumber`, `email`, `address`, `mapLink`, `workingHours`.
5. Fill in your offerings in the `services` array (works as services, menu items, packages, listings, or portfolio items). Each item has:
   - `name`
   - `price` (optional — leave `""` to hide it)
   - `description`
6. (Optional) Add `galleryImages` URLs and `reviews`.
7. (Optional) Add your `socialLinks`. Leave any link as `""` to hide it.
8. Save the file and refresh the browser.

> **Tip:** The `services`, `galleryImages`, and `reviews` sections automatically hide themselves when their arrays are empty.

## Preview locally

From inside the `universal-hub` folder, run:

```bash
python -m http.server 8080
```

Then open this in your browser:

```
http://localhost:8080
```

(If you use Python 2, use `python -m SimpleHTTPServer 8080` instead.)

## How the config works

Everything on the page is driven by `config.js`:

- **Brand & hero:** `businessName`, `category`, `tagline`, `description`
- **Theme:** `themeColor` automatically tints buttons, accents, icons, and highlights
- **Primary action:** `primaryActionLabel` + `whatsappNumber` + `whatsappMessage` power the hero button and the sticky mobile bar
- **Contact:** `phoneNumber`, `email`, `address`, `mapLink`, `workingHours`
- **Services/Menu/Portfolio:** `services` array (each item: `name`, `price`, `description`)
- **Gallery:** `galleryImages` array of image URLs (hidden when empty)
- **Reviews:** `reviews` array (each item: `name`, `text`, `rating` 1–5; hidden when empty)
- **Socials:** `socialLinks` (`instagram`, `facebook`, `tiktok`, `website`; empty ones are hidden)

## WhatsApp link format

The site builds WhatsApp links in this format:

```
https://wa.me/<number>?text=<encoded message>
```

Use the international number **without** `+`, spaces, or dashes. Example: `15551234567`.

## Deploying

Because this is plain static files, you can host it anywhere:

- **Netlify / Vercel:** drag-and-drop the `universal-hub` folder
- **GitHub Pages:** push the folder to a repo and enable Pages
- **Any web host:** upload the files via FTP

## Notes

- No external dependencies required. The page uses optional Google Fonts (DM Sans + Playfair Display) and gracefully falls back to system fonts if offline.
- Images in the sample config are loaded from Unsplash. Replace them with your own images/URLs for production.
- The layout is mobile-first, accessible (semantic HTML, labels, keyboard-friendly lightbox), and fast.
