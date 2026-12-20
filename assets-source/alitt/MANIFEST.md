# Alitt Insurance: image inventory from alittinsurance.com

Gathered 2026-12-19 from the agency's own WordPress.com site only. Pages fetched: `/`, `/about-the-agents/`,
`/carriers/`, `/our-services/`, `/contact-us/`, `/contact-us-2/`, and the two 2016 posts linked from the home page
(`/2016/08/09/about-the-agency/`, `/2016/08/09/who-needs-insurance/`). Page snapshots are in `_pages/`.

Every `<img>` on those pages resolves to one of eight uploads (all dated July 2016) plus three WordPress.com
platform assets. There are no CSS background images from the agency. The site's icon and apple-touch icon are
WordPress.com's defaults, not the agency's. The `/carriers/` page lists carrier names as plain text and serves
no carrier logo images.

Files are untouched originals. Pixel sizes were read from the file headers and match the `data-orig-size`
attributes the site declares. This folder is in `.vercelignore` and is not deployed.

| File | Source page | Source URL | Pixel size | What it shows | Proposed use |
|---|---|---|---|---|---|
| `logo-png.png` | Every page (site logo, header); OG image on `/` and `/contact-us-2/` | https://alittinsurance.com/wp-content/uploads/2016/07/logo-png.png | 3059×1776 PNG, transparent background, 51 KB | Agency logo: a grey and cyan wave mark with the wordmark "ALITT INSURANCE AGENCY" set beneath it in a bold sans (grey / cyan / grey). Contains the name. | **Logo.** Header left, and hero masthead beside DECLARATIONS. Icons: the wave mark alone is legible at 32px; the full lockup is not. Note the wordmark reads "Alitt Insurance **Agency**", not "Alitt Insurance". |
| `profile_beth.jpg` | `/about-the-agents/` (also its OG image) | https://alittinsurance.com/wp-content/uploads/2016/07/profile_beth.jpg | 226×293 JPEG, 32 KB | Portrait of Beth Ann Alitt (captioned "Beth" on the page under "Meet the Owner"): a smiling woman with dark shoulder-length hair, outdoors, water behind her. The JPEG has a sky-blue picture frame and the handwritten word "Beth" baked into it. Usable photo inside the frame is about 144×171 px. | **Portrait, §5 Parties.** Crop to the photo inside the frame; display at native size (well under 240 px). Far below the 400 px wanted. |
| `profile_andrew.jpg` | `/about-the-agents/` | https://alittinsurance.com/wp-content/uploads/2016/07/profile_andrew.jpg | 226×293 JPEG, 38 KB | Portrait of Andrew Hernandez (captioned "Andrew" on the page under "Insurance is a family business"): a smiling young man with short dark hair in a light blue collared shirt, red wooden wall behind him. Same baked-in blue frame and handwritten name. Usable photo inside the frame is about 160×183 px. | **Portrait, §5 Parties.** As above. |
| `cover-image_01_sunset-beach.jpg` | `/` (slider); post "About the agency" | https://alittinsurance.com/wp-content/uploads/2016/07/cover-image_01_sunset-beach.jpg | 4096×2726 JPEG, 1.3 MB | Beach at sunset with a town's lights along the shore. No people identifiable. Generic stock photo. | **Do not use** (stock). |
| `cropped-cover-image_03_mtn-house-lake.jpg` | `/` (slider); post "Who needs insurance?" | https://alittinsurance.com/wp-content/uploads/2016/07/cropped-cover-image_03_mtn-house-lake.jpg | 1500×674 JPEG, 249 KB | A chalet-style house among pines on a lake shore below forested mountains. Not a San Diego County office. Generic stock photo. | **Do not use** (stock). |
| `secondary-image_01_table-white-home-interior.jpg` | `/` (tile); `/our-services/` (header) | https://alittinsurance.com/wp-content/uploads/2016/07/secondary-image_01_table-white-home-interior.jpg | 5472×3648 JPEG, 11.9 MB | White pallet coffee table with a plant and a felt notebook in a grey-sofa living room. Generic stock photo. | **Do not use** (stock). |
| `carrier_02_man-people-space-desk.jpg` | `/` (tile); `/carriers/` (header and OG image) | https://alittinsurance.com/wp-content/uploads/2016/07/carrier_02_man-people-space-desk.jpg | 5616×3744 JPEG, 977 KB | Cropped torso of a person in a blue shirt writing in a notebook beside a laptop, orange wall. Face not shown; cannot tell who it is. Filename is a stock-library title. Generic stock photo. | **Do not use** (stock). |
| `contact-us_01_laptop-phone.jpg` | `/` (tile); `/contact-us/` (header and OG image) | https://alittinsurance.com/wp-content/uploads/2016/07/contact-us_01_laptop-phone.jpg | 5760×3840 JPEG, 4.7 MB | Open laptop, white mug, potted succulent and a phone on a wooden desk. Generic stock photo. | **Do not use** (stock). |
| `wpcom-favicon.ico` | Every page (`rel=icon`) | https://s1.wp.com/i/favicon.ico | 16×16 ICO, 15 KB | WordPress.com default favicon (the W). Platform asset, not the agency's. | **Do not use.** |
| `wpcom-webclip.png` | Every page (`rel=apple-touch-icon`) | https://s2.wp.com/i/webclip.png | 512×512 PNG, 6 KB | WordPress.com default app icon (white W on blue). Platform asset. | **Do not use.** |
| `wpcom-footer-logo.png` | Every page (footer "Blog at WordPress.com") | https://s-ssl.wordpress.com/i/logo/wpcom-gray-white.png | 500×500 PNG, 8 KB | WordPress.com logo, white W on grey. Platform asset. | **Do not use.** |

## Not found on the agency's site

- No photograph of either office (Escondido or Rancho Bernardo), inside or out.
- No photograph of the team together, or of either agent other than the two framed 226×293 profile images.
- No carrier logo images. The carriers page is a plain text list of names (Hippo appears twice).
- No agency favicon, app icon or share image of its own.
- No vector or larger version of the logo than the 3059×1776 PNG, which is comfortably large.

## Placed (pass 5)

Produced by `node scripts/images.mjs` from the originals above; nothing is enlarged, sharpened or retouched.

- `logo-png.png` → `public/images/logo.png` (480×270, hero masthead beside DECLARATIONS) and `public/images/logo-mark.png` (the wave mark alone, 255×120, header left beside the typeset name: the lockup's own wordmark is unreadable at header height). The wave mark is also `app/icon.png`, `app/apple-icon.png` and `public/icons/icon-512.png`.
- `profile_beth.jpg` → `public/images/portrait-party-1.jpg` (untreated crop, 135×168) and `portrait-party-1-print.png` (one-ink print), in § 5. The source is tilted about 8°, frame and photo together; the crop levels it and takes the photo inside the frame.
- `profile_andrew.jpg` → `public/images/portrait-party-2.jpg` (140×175) and `portrait-party-2-print.png`, in § 5.
- Nothing from the stock photos, nothing in § 1 (no office or team photo exists), no carrier logos.
