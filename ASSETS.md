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

## Fonts: Google Fonts

| Font | Use | License |
|---|---|---|
| IBM Plex Sans | Headings | SIL Open Font License 1.1 |
| Source Sans 3 | Body text | SIL Open Font License 1.1 |

Loaded from https://fonts.google.com via `css/styles.css`. Verify the licenses
on each font's Google Fonts page.

## Checklist when adding a new asset

1. Note the source URL and version here.
2. Read the license and note whether attribution is required.
3. Save the license text next to the files if the license requires it.
4. List where the asset is used.
