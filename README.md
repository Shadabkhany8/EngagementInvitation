# Mehvish Khan & Sayyed Fahad Ali — Engagement Invitation (`#MehvishAndFahad`)

A modern, single-page **Engagement (Sagai / Ring Ceremony)** invitation website crafted with React 18, Vite, Tailwind CSS, and Framer Motion.

- **Bride:** Mehvish Khan
- **Groom:** Sayyed Fahad Ali
- **Engagement Date:** 29th December
- **Venue:** Green Oasis Farm
- **Hashtag:** `#MehvishAndFahad`

---

## Features

- **Emerald, Gold, Cream & Rose-Gold Palette** with subtle Islamic geometric tessellations and floral motifs
- **Hero Section** with Bismillah header, interlocking gold rings & rotating mandala decoration, parallax backdrop, and live countdown timer
- **Save the Date** with large `29 December` showcase, highlighted calendar card, and one-click `.ics` calendar download
- **Our Story Timeline** with 4 editable milestones (First Meet, First Conversation, The Proposal, Engagement)
- **Venue & Map** featuring Green Oasis Farm details, dress code, embedded Google Map, and Get Directions link
- **Masonry Gallery** with hover zoom and full keyboard-accessible lightbox
- **RSVP Form** with validation, celebratory confetti burst, and confirmation toast
- **Extras:** Floating golden petals, golden ring loading screen, sticky transparent-to-solid navbar, mobile drawer, and optional ambient sound toggle

---

## Editing Content

All text, dates, venue address, Google Maps links, story milestones, gallery photo URLs, and blessings are centralized in:

```text
src/data/content.js
```

Update `INVITATION_CONTENT` in `src/data/content.js` to customize any detail without touching component code.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deployment to GitHub Pages

`vite.config.js` is pre-configured with:

```js
base: '/engagement-invitation/'
```

### Option A: Automatic Deployment via GitHub Actions (Recommended)

1. Create a GitHub repository named `engagement-invitation` (or update `base` in `vite.config.js` to match your repository name).
2. Push your code to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Add engagement invitation website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/engagement-invitation.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**, and under **Source**, choose **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build and publish your site on every push to `main`.

### Option B: Manual Deploy with `gh-pages`

```bash
npm run deploy
```

This runs `npm run build` and pushes `dist/` to the `gh-pages` branch.
