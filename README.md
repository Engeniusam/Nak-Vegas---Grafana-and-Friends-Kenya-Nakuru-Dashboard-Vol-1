# Nak Vegas - Grafana and Friends Kenya: Nakuru Dashboard Vol 1

A responsive, mobile-first tourism discovery web application for **Nakuru, Kenya**, built with React, TypeScript, Tailwind CSS, and Express, ready for deployment on **Google Cloud Run** and Real User Monitoring (RUM) observability with **Grafana Faro**.

## [Nak Vegas](https://nak-vegas.ai.studio)

[![Nak Vegas Application Screenshot](./src/assets/images/nak_vegas_screenshot_1796299004992.jpg)](https://nak-vegas.ai.studio)

Live App: [Naks Vegas](https://nak-vegas.ai.studio)

---

## Build & Observability Walkthrough

### Step 1: Design the UI in Google Stitch

Platform: [Google Stitch](https://stitch.withgoogle.com)

Use the following prompt in Google Stitch to generate the UI design screens and design system:

```text
Create a modern tourism discovery web application called Nak Vegas that automatically researches and showcases real tourist attractions, restaurants, hotels, nightlife venues, parks, cultural sites, and outdoor experiences in Nakuru, Kenya. Search for and feature well-known destinations such as Lake Nakuru National Park, Menengai Crater, Hyrax Hill Museum, Lord Egerton Castle, Kariandusi Museum, Lake Elementaita, and other popular local attractions. Generate destination cards with descriptions, ratings, categories, opening hours (where available), visitor tips, and beautiful imagery inspired by each location.

Build a responsive web application with pages for Explore, Attractions, Food & Nightlife, Nature & Wildlife, Events, and Travel Guides. Include search, filtering, interactive maps, recommended itineraries, nearby attractions, and trending destinations. Use a vibrant, modern design inspired by Nakuru's "Nak Vegas" brand, highlighting the city's wildlife, landscapes, entertainment, and culture. Structure the application so it can later be instrumented with Grafana Faro to demonstrate user journey tracking, performance monitoring, error tracking, latency monitoring, and real user monitoring dashboards.
```

---

### Step 2: Build the Application in Google AI Studio

Platform: [Google AI Studio](https://aistudio.google.com)

Export or attach the UI screens from Google Stitch in Google AI Studio and use the following prompt to build the full application:

```text
Using the attached UI screens as the design reference, build a responsive tourism web application called "Nak Vegas" that helps visitors discover Nakuru, Kenya. Recreate the same layout, navigation style, cards, and user experience shown in the screenshots while adapting all content to Nakuru tourist attractions, wildlife destinations, restaurants, entertainment venues, hotels, and cultural landmarks.

Populate the application with real Nakuru destinations such as Lake Nakuru National Park, Menengai Crater, Lord Egerton Castle, Hyrax Hill Museum, Lake Elementaita, and other notable attractions. Include destination cards, detailed pages, search, filtering, maps, ratings, and visitor recommendations. Use vibrant imagery, modern design, smooth animations, and a mobile-first experience inspired by Nakuru's "Nak Vegas" identity. Build the application with clean, production-ready code suitable for deployment to Google Cloud Run and later integration with Grafana Faro for user experience, performance, and error monitoring.
```

---

### Step 3: Publish to Google Cloud Run

Once the application is ready in Google AI Studio:

1. Click the **Publish** button in the top-right corner of **Google AI Studio**.
2. Follow the deployment prompt to build and deploy the container directly to **Google Cloud Run**.
3. The included `server.ts` Express server automatically binds to `0.0.0.0:${PORT || 3000}` and exposes a `/healthz` health check endpoint for Cloud Run.

#### App Screenshot

_Paste or upload your screenshot of the deployed **Nak Vegas** app on Google Cloud Run below:_

<!-- ![Nak Vegas Deployed on Cloud Run](./docs/screenshots/nak-vegas-cloud-run.png) -->

---

### Step 4: Observe the App with Grafana Faro

We use **Grafana Faro** (`https://grafana.com/oss/faro/`) to observe real user experience, frontend performance, and errors across the **Nak Vegas** application:

- **User Journey Events**: Tracks navigation (`nav_click`), search submissions (`search_submit`), category filtering (`filter_change`), map pin selections (`map_pin_click`), destination detail views (`destination_detail_open`), itinerary exploration (`itinerary_explore`), saved trip toggles (`itinerary_toggle`), and visitor review submissions (`review_submitted`).
- **Performance & Web Vitals**: Captures browser performance measurements (including Largest Contentful Paint via `PerformanceObserver`).
- **Error Tracking**: Hooks into global `error` and `unhandledrejection` listeners via `src/lib/faro.ts` so exceptions forward cleanly to your Faro collector.

Configure the optional environment variables in `.env` (see `.env.example`):

```env
VITE_FARO_COLLECTOR_URL="https://faro-collector-prod-example.grafana.net/collect/your-app-key"
VITE_FARO_APP_NAME="nak-vegas-web"
VITE_FARO_ENVIRONMENT="production"
```

#### Grafana Faro Dashboard Screenshot

<img width="2555" height="1303" alt="image" src="https://github.com/user-attachments/assets/75d407c1-9652-4f2a-a5f6-a065a523f8aa" />


<!-- ![Nak Vegas Grafana Faro Dashboard](./docs/screenshots/nak-vegas-faro-dashboard.png) -->

---

## Featured Nakuru Destinations

- **Lake Nakuru National Park** — Rhino sanctuary, Rothschild giraffes, flamingos, and Baboon Cliff
- **Menengai Crater** — 12 km wide volcanic caldera and hiking trails
- **Lord Egerton Castle** — 1938 Tudor-style stone mansion in Ngata
- **Hyrax Hill Museum** — Prehistoric Iron Age & Neolithic archaeological site
- **Kariandusi Museum** — Lower Paleolithic obsidian hand-axe site near Gilgil
- **Lake Elementaita** — UNESCO World Heritage alkaline lake and Kekopey Hot Springs
- **Taidy's & Kenyatta Ave** — Nakuru CBD nyama choma terraces and nightlife
- **Sarova Woodlands Hotel** — Milimani woodland stay and courtyard dining

## Local Development

```bash
npm install
npm run dev
```

For a production build and server preview:

```bash
npm run build
NODE_ENV=production npm start
```
