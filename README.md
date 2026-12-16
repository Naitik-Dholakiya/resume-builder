# ATS Resume Builder

A free, private, ATS-friendly resume builder built with React + Vite.

## Features
- Six guided steps: Personal · Summary · Experience · Education · Skills · Design
- Live **resume score** (out of 100) with an actionable "next best step"
- Three single-flow, parse-friendly templates (Modern, Executive, Minimal), six accent colours + custom, comfortable/compact spacing
- True A4 live preview (WYSIWYG) with page-count estimate
- **Text-based PDF export** via the browser print engine (selectable text, live links)
- Auto-saves to local storage (cleared after 1 hour of inactivity); nothing is uploaded
- Fully responsive, with an Edit / Preview switcher on mobile

## Run it
```bash
npm install
npm run dev      # development
npm run build    # production build -> dist/
npm run deploy   # publish to GitHub Pages
```

## Project structure
```
src/
  components/
    common/        Navbar, Footer, Logo, Stepper, ResumeScore, ScaledPage, Field
    forms/         One form per step (Personal, Summary, Experience, Education, Skills, Design)
    preview/       ResumePreview (picks the template)
    suggestions/   TipCard (per-step writing advice)
  templates/       ModernTemplate, ExecutiveTemplate, MinimalTemplate + templates.css
  context/         ResumeContext (state, autosave, session expiry)
  hooks/           useResume
  pages/           Landing, Builder
  utils/           calculateScore, resumeDefaults (+ sample data), steps, exportPdf
```

## Adding a template
1. Create `src/templates/YourTemplate.jsx` (receives `{ data }`).
2. Add its styles to `templates.css` under `.tpl-yourkey`.
3. Register it in `ResumePreview.jsx` and `TEMPLATES` in `utils/resumeDefaults.js`.

## Exporting a clean PDF
Click **Export PDF** → choose **Save as PDF** → untick *Headers and footers*.
