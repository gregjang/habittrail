# Third-party assets

Everything in this file is used on the HabitTrail website. Check the license of
each source again before adding or updating an asset: licenses can change.

## Icons: Lucide

| Item | Details |
|---|---|
| Source | https://lucide.dev (package: `lucide-static` v1.87.0, fetched from https://unpkg.com/lucide-static) |
| License | ISC. Some icons derived from Feather are under the MIT License. Full text: [`assets/icons/LICENSE-lucide.txt`](assets/icons/LICENSE-lucide.txt) |
| Copyright | (c) 2026 Lucide Icons and Contributors; (c) 2013-present Cole Bemis (Feather, MIT) |
| Attribution | Not required on the page, but the license notice must stay with copies of the icon files. Keep `LICENSE-lucide.txt` next to them. |

| Icon | File | Used in |
|---|---|---|
| `circle-check` | `assets/icons/circle-check.svg` | `index.html`, "Track your habits" card |
| `flame` | `assets/icons/flame.svg` | `index.html`, "Keep your streaks going" card |
| `bell` | `assets/icons/bell.svg` | `index.html`, "Get reminders" card |

The icons are also inlined in `index.html` so they take the text color
(`currentColor`). The files in `assets/icons/` are the original copies.

## Illustration: unDraw

| Item | Details |
|---|---|
| Source | https://undraw.co (illustration "Healthy habit", https://cdn.undraw.co/illustrations/healthy-habit_2ata.svg) |
| License | unDraw License: free for personal and commercial use, no attribution required. Full text: [`assets/illustrations/LICENSE-undraw.txt`](assets/illustrations/LICENSE-undraw.txt), copied from https://undraw.co/license on 2026-12-05 |
| Copyright | Copyright 2026 Katerina Limpitsouni |
| Restrictions | Do not redistribute illustrations in packs, build a similar or competing service, or use them for AI/ML training. Using them to decorate this website is the intended use. |
| Modification | The accent color `#6c63ff` was changed to the brand primary `#2B7556` in every illustration (modifying is allowed). |

| File | unDraw illustration | Used in |
|---|---|---|
| `assets/illustrations/healthy-habit.svg` | "Healthy habit" (`healthy-habit_2ata`) | `index.html`, hero section |
| `assets/illustrations/mobile-app.svg` | "Mobile app" (`mobile-app_aftb`) | `index.html`, download section |
| `assets/illustrations/faq.svg` | "FAQ" (`faq_pgxi`) | `support.html`, page intro |
| `assets/illustrations/private-data.svg` | "Private data" (`private-data_934y`) | `privacy.html`, page intro |

All four are decorative (`alt=""`) and use the same recolor (`#6c63ff` to `#2B7556`).
Original files: `https://cdn.undraw.co/illustrations/<id>.svg`.

## Fonts: Google Fonts

| Font | Use | License |
|---|---|---|
| IBM Plex Sans | Headings | SIL Open Font License 1.1 |
| Source Sans 3 | Body text | SIL Open Font License 1.1 |

Self-hosted from `assets/fonts/` (latin subset, woff2, downloaded from
https://fonts.google.com) and declared with `@font-face` in `css/styles.css`.
License notice: [`assets/fonts/LICENSE-fonts.txt`](assets/fonts/LICENSE-fonts.txt).
Verify the licenses on each font's Google Fonts page.

## Favicon

| File | Details |
|---|---|
| `favicon.svg` | Lucide `circle-check` (ISC, see above) in white on a brand-green (`#2B7556`) rounded square. Used by modern browsers. |
| `favicon.ico` | 32x32 PNG-in-ICO render of the SVG, for older browsers and the default `/favicon.ico` request. |
| `apple-touch-icon.png` | 180x180 full-square render (no rounded corners; iOS rounds it itself). |

## Social preview image

| File | Details |
|---|---|
| `assets/social/social-card.png` | 1200x630 PNG shared by all pages (`og:image`, `twitter:image`). Built from the unDraw "Healthy habit" illustration above, the site fonts, and the brand colors. |

## Checklist when adding a new asset

1. Note the source URL and version here.
2. Read the license and note whether attribution is required.
3. Save the license text next to the files if the license requires it.
4. List where the asset is used.
