# The Mart SF / OpenAI — Asset replacement guide

This is a responsive, static HTML/CSS/JS prototype intended for GitHub Pages and a Vev iframe embed.

## Replace assets without changing layout

The first version uses designed CSS placeholders rather than empty image boxes. When final media is ready:

1. Add approved files to the matching folder under `public/assets/`.
2. Update the asset paths in `src/content.js`.
3. In `index.html`, replace the relevant placeholder `<div>` with an `<img>` or `<video>` element using the corresponding path. Preserve the existing wrapper class so the layout and responsive behavior remain intact.
4. For video, use an optimized MP4 (H.264), muted, playsinline, and provide a poster image. Avoid autoplay with sound.
5. For floorplans, use high-resolution WebP/PNG or optimized SVG; keep a separate downloadable PDF if needed.

## Asset slots

| Slot | Folder | Suggested format | Notes |
|---|---|---|---|
| Hero film / artwork | `public/assets/video/`, `brand/` | MP4 / WebP | Wide 16:9 or 2:1; provide poster |
| Campus exterior / aerial | `public/assets/architecture/` | WebP / JPG | Wide landscape, ideally 2400px+ |
| Interiors / amenities | `public/assets/interiors/` | WebP / JPG | Landscape; consistent color grade |
| Floorplates / stacking plan | `public/assets/floorplans/` | SVG / WebP / PNG / PDF | Keep labels legible at mobile size |
| The Mart logo / identity | `public/assets/brand/` | SVG / PNG | Transparent background preferred |
| Map graphics | `public/assets/map/` | SVG / WebP | Vector preferred for markers/overlays |

## Central configuration

`src/content.js` is the single place for the asset manifest and Mapbox configuration. Never commit a secret Mapbox `sk.` token. Use a public `pk.` token restricted to the deployed hostname. The prototype currently shows a schematic map with working category filters; it is not yet a live geospatial Mapbox map.

## Before publication

- Replace all placeholder contact details.
- Confirm all building specifications and approved copy with the leasing team.
- Verify all map pins, walking distances, and routes against approved GIS/map data.
- Confirm rights/approvals for every image, video, font, and logo.
- Test mobile layout, keyboard focus, reduced-motion preferences, and Vev iframe height/scroll behavior.
