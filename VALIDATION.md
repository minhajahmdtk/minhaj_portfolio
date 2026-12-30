# Validation results

Executed locally on December 30, 2026, using the existing installed dependencies, Node 24.19.0, Vite 6.4.6 and headless Chrome 159. No application dependencies or test frameworks were added.

## Build and local serving

- `npm.cmd ls --depth=0`: the existing React, React DOM, Vite, Tailwind and plugin dependencies are installed.
- `npm.cmd run dev -- --host 127.0.0.1`: started successfully at `http://127.0.0.1:5173`.
- `npm.cmd run build`: passed. Vite transformed 52 modules; final output included a 28.83 kB stylesheet and a 178.34 kB JavaScript bundle (56.10 kB gzip).
- `npm.cmd run preview -- --host 127.0.0.1`: served the production build successfully at `http://127.0.0.1:4173`.
- Lint: not run because no lint script or configuration exists in the original project.

## Browser checks

A temporary Node script drove Chrome through the DevTools Protocol against both the development server and production preview. Both runs passed these application checks:

- All eight visible sections appear in the requested order. The research section and its navbar entry remain hidden while publication information is incomplete.
- Exactly one page-level `h1`, two experience cards, five projects, three education entries and four certifications render.
- Every internal anchor targets an existing element; navbar and footer links use the updated section IDs.
- Mobile menu opens, closes after selecting a section, and closes on Escape with focus returned to its toggle.
- The resume dialog opens with focus inside, contains keyboard traversal, locks background scrolling, closes using Escape, the close button or the backdrop, and restores focus to Download CV.
- All four resume links have the `download` attribute and return HTTP 200 with `application/pdf` and a valid `%PDF-` header on both servers.
- Project details expand and collapse through keyboard Enter activation.
- All displayed local images decode successfully. All 12 unique local image/PDF references checked in source also exist in the production output.
- No horizontal overflow at 320, 375, 768, 1024 or 1440 pixel viewport widths, including the tested expanded project detail on mobile.
- Mail, phone and WhatsApp links use the expected `mailto:`, `tel:` and `https://wa.me/` destinations. Device-specific mail and phone apps were not launched.
- Scroll timeline support and the original `orbit-reveal` animation were detected in normal motion mode. The project card hover changes the background to black, translates it upward by 10 pixels and scales it to 1.03. Screenshots were also reviewed in reduced-motion mode.
- No React console warnings, JavaScript console errors or uncaught application exceptions were detected after fixing the React 18 image attribute warning found during development.

## Resume integrity

SHA-256 comparisons between the four originals in Downloads and the new public copies all matched. The one-page MERN and Python PDFs each contain one page; the general and detailed MERN PDFs each contain two pages. No PDF contents were edited.

| Public URL | Bytes returned by both servers |
| --- | ---: |
| `/resumes/software-engineer.pdf` | 77,645 |
| `/resumes/mern-one-page.pdf` | 75,748 |
| `/resumes/mern-detailed.pdf` | 101,074 |
| `/resumes/python-developer.pdf` | 75,151 |

## External links and limitations

The five GitHub repository pages opened successfully using the web tool: [Incidex](https://github.com/minhajahmdtk/Incidex), [Auto-Vision](https://github.com/minhajahmdtk/Auto-vision), [PulseTrack](https://github.com/minhajahmdtk/PulseTrack), [Fitness Tracker](https://github.com/minhajahmdtk/Fitness-Tracker), and [FilmSpace](https://github.com/minhajahmdtk/Filmspace). The Incidex URL was extracted from the PDF's embedded hyperlink rather than inferred from a project name. Existing repository URLs were preserved.

Chrome in this restricted environment reported `net::ERR_NETWORK_ACCESS_DENIED` for the existing Google Fonts and Devicon external stylesheets. Their production loading and exact font/icon appearance therefore could not be fully verified here. Those stylesheet references are unchanged; confirm them with an ordinary internet-connected browser before publishing.

No live demo URLs, certificate credentials, Incidex screenshot or complete research metadata were supplied. Optional links are omitted, a text-only Incidex image area is used, and research stays hidden. The general resume's stale location and ongoing internship status are flagged in `README.md` for review.

The site has not been deployed, and no claim is made about an updated live Vercel deployment. Chrome checks do not replace a cross-browser Safari/Firefox or physical-device review.

## Manual review after deploying

Open the live site at phone and desktop widths, use the navbar and keyboard, open and close each project detail, and download all four resumes. Confirm the font/icon CDN requests succeed and the social preview URL points to the live domain. The run and Vercel build settings are documented in `README.md`.
