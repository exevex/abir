# Guidance Foundation — Static Website Rebuild

A ground-up static HTML, CSS, and JavaScript rebuild of [https://gfjc.in](https://gfjc.in) (**Guidance Foundation**, Talai, Jarur, Raghunathganj, Murshidabad, West Bengal – 742235 | CBSE Affiliation No. `2430300` | School No. `16053`).

**Live Site (GitHub Pages):** https://abirzzzzx.github.io/guidance-foundation/

## Highlights

- **Original Design & Visual Identity:** Built from scratch around the official circular crest palette — Royal Cobalt (`#0D259E`), Deep Navy (`#07165E`), Warm Parchment Ivory (`#F8F7F3`), Crest Ice Mist (`#EAF1FC`), and Torchlight Gold (`#C88A1E`) — with persistent **Light & Dark themes**.
- **Self-Hosted Open-Licensed Fonts (SIL OFL 1.1):** `Fraunces` (display), `Instrument Sans` (UI/body), and `Noto Sans Bengali` (Bengali script support), stored locally in `assets/fonts/`.
- **100% Migrated Local Assets:** All 12 school photographs, 2 avatars, 4 brand/favicon files, 11 Annual Syllabus PDFs (Nursery–Class VIII), 15 Mandatory Public Disclosure PDFs, and Prospectus 2027 PDF saved locally. The third-party Unsplash stock photo from `gfjc.in` was replaced with an authentic school classroom photograph (`assets/media/photos/event-highlight.jpg`).
- **Accessible Navigation & Interactivity:** Reorganized sticky menu, mobile off-canvas drawer, instant client-side site search (`/` or `Ctrl+K`), breadcrumbs with JSON-LD schema, back-to-top button, quick Call & Apply Now actions, animated hero slideshow, scroll reveals, verified-fact counters, click-to-load YouTube embeds, and `prefers-reduced-motion` support.
- **Static Forms via Email:** Enquiry modal, Contact form, and Career application form validate inputs and open a prefilled `mailto:office.guidancefoundation@gmail.com` email with copy-to-clipboard fallback.

## Flagged Source Conflicts & Broken Origin Items

Full details are also published on [`audit.html`](./audit.html):

1. **Teacher Coordinator Phone Conflict:** Listed as `7409918715` in the `gfjc.in` header and `7407918715` in the `gfjc.in` footer. Both are preserved and explicitly flagged on the Contact page and footer.
2. **Broken Origin Dynamic APIs:** `about/getTeachers`, `gallery/getGalleryEvents`, `notice/getNotices`, `home/getNotices`, and `career/getCareerPost` currently return HTTP 401 (`API key is required`) or error on `gfjc.in`. Static equivalents (official `faculty_updated.pdf`, 12 school photos, 4 events, official Admission Notice poster, and Academic Calendar PDF) are provided locally.
3. **Broken Origin Portrait:** `assets/img/guidance-images/principal.jpg` returns an HTML fallback on `gfjc.in`; the official school crest is used alongside Principal Sudip Kumar Patra (M.Sc., B.Ed).
4. **Fixed Broken Origin Links:** Repaired unparsed PHP tag in Class VIII Annual Syllabus download link; removed dead `gfjc22.in` canonical/OG domain; fixed mismatched page titles.

## Credits

Credits: Abir Karmakar
