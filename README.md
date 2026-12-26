# Guidance Foundation — Static Website Rebuild

A ground-up static HTML, CSS, and JavaScript rebuild of [https://gfjc.in](https://gfjc.in) (**Guidance Foundation**, Talai, Jarur, Raghunathganj, Murshidabad, West Bengal – 742235 | CBSE Affiliation No. `2430300` | School No. `16053`).

**Live Site (GitHub Pages):** https://exevex.github.io/abir/

## Highlights

- **Original Design & Visual Identity:** Built from scratch around the official circular crest palette — Royal Sapphire (`#0B1F7A`), Cobalt (`#1637C8`), Warm Ivory (`#FAF9F5`), Crest Ice (`#EDF3FF`), and Ceremonial Gold (`#C98A1B`) — with persistent **Light & Dark themes** and separate Desktop (`>= 1024px`) and Mobile (`< 1024px`) views.
- **Self-Hosted Open-Licensed Fonts (SIL OFL 1.1):** `Fraunces` (display), `Instrument Sans` (UI/body), and `Noto Sans Bengali` (Bengali script support), stored locally in `assets/fonts/`.
- **Local Migrated Assets & Updated Campus Photos:** All school photographs (including updated hero slideshow photos `creative.jpg`, `foundation.jpg`, and `serene.jpg`), 2 avatars, 4 brand/favicon files, 11 Annual Syllabus PDFs (Nursery–Class VIII), 15 Mandatory Public Disclosure PDFs, and `Prospectus_2027.pdf` are saved locally.
- **Accessible Navigation & Interactivity:** Desktop mega-dropdown header, mobile app-style top bar + persistent bottom tab bar + slide-out drawer, instant client-side search (`/` or `Ctrl+K`), breadcrumbs with JSON-LD schema, back-to-top button, quick Call & Apply Now actions, animated hero slideshow, scroll reveals, verified-fact counters, click-to-load YouTube embeds, and `prefers-reduced-motion` support.
- **Static Forms via Email:** Enquiry modal, Contact form, and Career application form validate inputs and open a prefilled `mailto:office.guidancefoundation@gmail.com` email with copy-to-clipboard fallback.

## Migration Audit, Asset Notes & Source Conflicts (`gfjc.in`)

All migration notes and source-site diagnostics are documented here (kept off the public-facing school pages):

### 1. Flagged Conflicts & Source Anomalies
- **Teacher Coordinator Phone Conflict:** Listed as `7409918715` in the `gfjc.in` header and `7407918715` in the `gfjc.in` footer. Both numbers are preserved on the Contact page and footer.
- **Unsplash Stock Photo Replaced:** The third-party stock image (`images.unsplash.com/photo-1600880292203-757bb62b4baf`) on the original homepage Vision/Mission section was replaced with an authentic school classroom photograph (`assets/media/photos/event-highlight.jpg`).
- **Principal Name & Portrait:** Principal name is set to **Easar Ahmed** (`M.Sc., B.Ed`) across all pages. On the original `gfjc.in/about/leadership` page, `assets/img/guidance-images/principal.jpg` returned an HTML fallback instead of an image file; the official school crest is displayed instead.
- **Class VIII Annual Syllabus Download Repaired:** On `gfjc.in/academic/curriculum`, the Class VIII download link contained an unparsed PHP tag (`?php echo URL ?>assets/img/syllabus_pdf/Class_VIII_annual_syllabus.pdf`); repaired and saved locally to `assets/docs/syllabus/Class_VIII_annual_syllabus.pdf`.
- **Dead Canonical / OG Domain Removed:** Removed dead `https://gfjc22.in` metadata references from the original site.
- **Mismatched Page Titles & Dead Link Fixed:** Fixed original mislabeled page titles (`High School` / `Remedial School`) and replaced the dead `#` Feedback header link with working Enquiry & Contact forms.

### 2. Broken Dynamic APIs on Origin Server (`gfjc.in`)
- `/about/getTeachers` — returned JSON error (`Failed to retrieve teacher list`). Replaced with CBSE staff composition stats and the official `assets/docs/disclosure/faculty_updated.pdf`.
- `/gallery/getGalleryEvents` — returned HTTP 401 (`API key is required`). All static school photos and featured events are hosted locally.
- `/notice/getNotices` & `/home/getNotices` — returned HTTP 401 / error. Official Admission Notice banner, Session 2025 schedule, and `assets/docs/disclosure/academic_calender.pdf` are hosted locally.
- `/career/getCareerPost` — returned HTTP 401 (`API key is required`). The Careers form lets applicants enter any role/subject and opens a prefilled email to `office.guidancefoundation@gmail.com`.

### 3. Local Assets Inventory
- `assets/brand/`: `logo.png`, `apple-touch-icon.png`, `favicon-32x32.png`, `favicon-16x16.png`
- `assets/media/photos/`: `creative.jpg`, `foundation.jpg`, `serene.jpg`, `campus-1.jpg`, `campus-2.jpg`, `independence-day.jpg`, `sports-day.jpg`, `event-highlight.jpg`, `school-poster.jpeg`, `science-festival.jpg`, `academic-awards.jpg`, `admission-notice.jpg`, `curriculum.jpg`, `syllabus.jpg`, `fee-structure-2025-26.jpeg`
- `assets/media/avatars/`: `woman.png`, `man.png`
- `assets/docs/prospectus/`: `Prospectus_2027.pdf`
- `assets/docs/syllabus/`: 11 Annual Syllabus PDFs (Nursery, Jr KG, Sr KG, Classes I–VIII)
- `assets/docs/disclosure/`: 15 CBSE Mandatory Public Disclosure PDFs (`MPDF.pdf`, `faculty_updated.pdf`, `Grant_CBSE_Affiliation.pdf`, `Trust_Deed.pdf`, `NOC_EduDepartment_StateGovt.pdf`, `BuildingSafetyCert_PWD.pdf`, `fire_updated.pdf`, `DEO.pdf`, `water_updated.pdf`, `Annual_Report_12_11_2022.pdf`, `Guidance_Foundation_Fees_Structure.pdf`, `academic_calender.pdf`, `SMC.pdf`, `PTA2022-23.pdf`, `AISSE_2025-2026_Results.pdf`)

## Credits

Credits: Abir Karmakar
