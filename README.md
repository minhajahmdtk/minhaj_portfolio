# Minhaj Ahammed TK's portfolio

A frontend-only React 18, Vite, JavaScript and Tailwind CSS portfolio. The original gradient, fonts, photographs, project images, Devicon icons, rounded cards, hover effects and scroll animations are preserved. No runtime dependencies were added.

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. On Windows PowerShell systems that block `npm.ps1`, use `npm.cmd` in place of `npm`.

```sh
npm run build
npm run preview
```

The production output is `dist/`. This repository has no configured lint command or test framework.

## Deploy to Vercel

Use the Vite framework preset with this directory as the project root, `npm run build` as the build command, and `dist` as the output directory. Commit/include `public/resumes` and `public/assets` in the deployment. No environment variables, backend, API service or custom route rewrites are required. Resume and image URLs are rooted at `/`, matching the existing Vercel deployment.

If the production domain changes, update the canonical URL and social image URLs in `index.html` and the portfolio URL in `src/data/profile.js`. Deployment has not been performed as part of this update.

## Maintain content

| File | Content |
| --- | --- |
| `src/data/profile.js` | Identity, About paragraphs, availability, location and contact links |
| `src/data/experience.js` | Completed internships, newest first |
| `src/data/projects.js` | Project order, descriptions, verified metrics, stacks and optional URLs/images |
| `src/data/skills.js` | Skills, category labels and the original desktop icon positions |
| `src/data/education.js` | B.Tech and school qualifications |
| `src/data/certifications.js` | Certificate titles, issuers, years and optional credential links |
| `src/data/resumes.js` | Download labels and public PDF URLs |
| `src/data/publications.js` | Disabled publication record and completeness gate |

Project details use native `<details>`/`<summary>` controls, which support keyboard activation without a modal library. The resume picker uses native `<dialog>` focus containment, Escape-to-close and focus restoration, with body scrolling locked while open. The expanded navbar supports Escape and closes after selecting a section.

Tailwind uses the existing Vite plugin. `src/index.css` retains the original theme tokens and animation keyframes and adds focus visibility, smooth scrolling and reduced-motion behavior. Google Fonts and Devicon still require an internet connection, as in the original portfolio.

## Resume files and discrepancy to review

The four requested PDFs were located in the user's Downloads folder, reviewed and copied without editing. SHA-256 comparisons confirmed each copy matches its original.

| Original file | Public download | Pages |
| --- | --- | --- |
| `Minhaj_Ahammed_resume_main (1).pdf` | `public/resumes/software-engineer.pdf` | 2 |
| `minhajahammed_resume_mern (2).pdf` | `public/resumes/mern-one-page.pdf` | 1 |
| `minhajahammed_resume_mern (3).pdf` | `public/resumes/mern-detailed.pdf` | 2 |
| `Minhajahmd_resume_python (2).pdf` | `public/resumes/python-developer.pdf` | 1 |

**Review the general Software Engineer PDF before sending it to employers:** its header says Thiruvananthapuram and its summary describes the ICT Academy internship as ongoing. The newer resumes and requested website content use Kozhikode and the completed October–November 2026 internship. The PDF has deliberately not been altered. Replace it with a corrected original when ready; its public filename can stay the same. The previous `public/Minhajahmd_resume.pdf` also remains untouched for compatibility with old links.

## Missing assets and optional content

- **Incidex screenshot:** set the Incidex `image` field in `src/data/projects.js` to a real image's public URL after adding the image under `public/assets`. Until then, the card displays a text-only project area. Its GitHub URL was recovered from the resume's actual hyperlink: <https://github.com/minhajahmdtk/Incidex>.
- **Certificate credentials:** supply actual URLs or public certificate asset paths in `credentialUrl`; links are hidden while null.
- **Research publication:** supply title, venue, date, authors and publication URL in `src/data/publications.js`, optionally a DOI, then set `enabled: true`. Both the section and navigation link stay hidden until those fields are complete. No title, authorship or publication venue has been inferred from the resume's brief mention.
- **Live demos:** all `liveDemo` values remain null because none were supplied. Add only verified working URLs.

## Files changed

Updated: `index.html`, `README.md`, `src/App.jsx`, `src/index.css`, and `src/components/{About,Contact,Footer,Hero,Navbar,Projects,Skills}.jsx`.

Added: `VALIDATION.md`, `src/components/{Certifications,Education,Experience,InfoCard,Publications,ResumeDownloads,SectionHeading}.jsx`, the eight `src/data/*.js` files above, and the four `public/resumes/*.pdf` files above.

The original assets, `src/animations.js`, `Icon.jsx`, `Container.jsx`, package manifest, lockfile and Vite configuration are unchanged.

See `VALIDATION.md` for the checks executed and their results.
