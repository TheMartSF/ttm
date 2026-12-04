# The Mart SF — OpenAI microsite prototype

A responsive editorial microsite prototype inspired by the supplied Aether artboard: near-black surfaces, expressive serif italics, a restrained cyan/magenta/amber refraction accent, fine rules, and architectural grid motifs. 

## Run locally

No build step is required. Open `index.html` in a browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Create a repository and upload the contents of this folder (not the enclosing folder).
2. In repository Settings → Pages, choose deploy from the `main` branch and `/ (root)`.
3. Wait for the published URL, then test it on desktop and mobile.
4. Embed the published URL in a Vev iframe; set a responsive width and a generous height, then test scrolling and mobile viewport behavior.

## Current prototype scope

- Responsive landing page with hero, campus overview, scale/autonomy, amenities, connectivity, closing CTA, and broker contact.
- Designed visual placeholders for hero artwork, building imagery, floorplate diagrams, and amenity photography.
- Interactive schematic map category controls and point detail popups.
- Central asset manifest in `src/content.js` and replacement instructions in `ASSET-GUIDE.md`.

## Important content note

The property facts in the prototype are drawn from the supplied `26.11.30 The Mart SF OpenAI TTM V1.docx` and the project brief pasted in chat. The location walking-time/distance table follows the corrected brief pasted in chat. Verify all figures, walking routes, map locations, and final approved language before external publication. The older Vanderbilt-oriented creative brief is not used as a content source.

## Mapbox next step

The existing style URL and camera values supplied in chat are saved in `src/content.js`. The map is currently a visual prototype so the site works without credentials. A live Mapbox implementation should be connected once a restricted public `pk.` token and confirmed POI layer IDs/source schema are available. Do not put a secret `sk.` token in this repository.
