<div align="center">

<img src="idr-logo-icon.svg" width="80" alt="IDR Logo" />

# Institute of Digital Risk — IDR

**A fully responsive, single-page marketing homepage built with semantic HTML5, Vanilla CSS, and Vanilla JavaScript.**

[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-Vanilla-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Responsive-Mobile--First-4CAF50)](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
[![Accessible](https://img.shields.io/badge/Accessibility-ARIA--Labelled-blue)](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA)

---

*Train. Hire. Innovate. Deploy. — The UK's industry-led institute for digital and AI risk.*

</div>

---

## 📸 Screenshots

### Hero Section
> Dark, full-viewport hero with animated floating 3D cube, badge, headline, CTAs, and stats bar.

![Hero Section](screenshots/hero.png)

---

### Services — Three Pillars
> Three service cards showcasing IDR Academy, Innovation & Incubation, and Advisory Services.

![Services Section](screenshots/services.png)

---

### About IDR
> Two-column layout with info cards covering Academic Partnership, Industry-Led Delivery, and End-to-End Risk Capability.

![About Section](screenshots/about.png)

---

### Footer
> Four-column footer with brand description, navigation links, service links, focus area links, and social icons.

![Footer Section](screenshots/footer.png)

---

## 📁 Project Structure

```
AKOIN-Assignment/
│
├── index.html              # Main single-page HTML (semantic HTML5)
├── styles.css              # Global stylesheet — 1,016 lines, Vanilla CSS
├── script.js               # JavaScript interactions — 234 lines, ES6+
│
├── idr-logo-icon.svg       # IDR icon-only logo (3D isometric cube)
├── idr-logo-full.svg       # IDR full logo (icon + wordmark)
│
├── screenshots/            # README screenshots
│   ├── hero.png
│   ├── services.png
│   ├── about.png
│   └── footer.png
│
└── README.md               # This file
```

---

## 🚀 Getting Started

### Prerequisites

You need one of the following to serve the site locally:
- **Node.js** (v14+) — recommended
- Any static file server

### Run Locally

**Using `npx http-server` (Node.js):**
```bash
npx -y http-server . -p 8080 --cors
# Then open: http://localhost:8080
```

**Using `npx serve` (Node.js):**
```bash
npx -y serve . -p 8080
# Then open: http://localhost:8080
```

**Using VS Code:**
Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension, right-click `index.html` → *Open with Live Server*.

> ⚠️ The site must be served via HTTP — opening `index.html` directly as a `file://` URL will block Google Fonts from loading.

---

## 🏗️ Architecture

This is a **pure front-end, zero-dependency** project. No frameworks, no build tools, no package manager needed.

| Layer | Technology | Details |
|-------|-----------|---------|
| Structure | HTML5 | Semantic elements: `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` |
| Styling | Vanilla CSS | CSS custom properties, Grid, Flexbox, `clamp()`, animations |
| Interactivity | Vanilla JS (ES6+) | `IntersectionObserver`, smooth scroll, form validation |
| Fonts | Google Fonts | Space Grotesk (headings) + Inter (body) |
| Icons / Logo | Inline SVG | Hand-crafted geometric cube logo |

---

## 🎨 Design System

### Colour Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--orange` | `#FF6B00` | Primary accent, CTAs, highlights |
| `--orange-lt` | `#FF9A00` | Gradient end, hover states |
| `--orange-dk` | `#CC5500` | Cube shadow face |
| `--dark` | `#111827` | Page background |
| `--dark-2` | `#1F2937` | Card backgrounds |
| `--black` | `#0D0D0D` | Services / Contact section background |
| `--mid` | `#6B7280` | Secondary text, labels |
| `--white` | `#FFFFFF` | Primary text |

### Typography

| Role | Font | Weight |
|------|------|--------|
| Headings | Space Grotesk | 700 / 800 |
| Body | Inter | 400 / 500 / 600 |
| Labels | Inter | 700, uppercase, tracked |

---

## 📄 Page Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Navigation** | Sticky glassmorphism nav, scroll-aware background, mobile hamburger |
| 2 | **Hero** | Full-viewport, animated floating cube, badge, headline, dual CTA, stats |
| 3 | **Partnership Strip** | Framework logos: NIST CSF, ISO 27001, NIS2, DORA, UK Cyber Strategy, NCSC |
| 4 | **About IDR** | Two-column grid — three info cards + about copy + topic tags |
| 5 | **Services** | Three pillar cards (Academy / Innovation & Incubation / Advisory) + Pipeline |
| 6 | **Community** | Who We Serve — four audience cards + six sector chips |
| 7 | **Contact** | Registration form with live validation + success toast notification |
| 8 | **Footer** | Four-column, brand copy, links, focus areas, social icons |

---

## ⚙️ JavaScript Features

| Feature | Implementation |
|---------|---------------|
| Sticky Nav | `window.scroll` event + CSS class toggle |
| Smooth Scrolling | `scrollTo({ behavior: 'smooth' })` with nav offset |
| Mobile Menu | CSS transform animation + `aria-expanded` toggling |
| Scroll Reveal | `IntersectionObserver` with staggered children delay |
| Active Nav Link | `IntersectionObserver` on sections with `rootMargin` |
| Form Validation | Custom validators with inline error states + success toast |
| Counter Animation | `requestAnimationFrame` number ticker on hero stats |
| Pipeline Hover | Synchronised arrow highlight on step hover |

---

## 📱 Responsive Breakpoints

| Breakpoint | Layout Changes |
|-----------|---------------|
| `> 1024px` | Full desktop layout — multi-column grids, floating cube visible |
| `768px – 1024px` | Tablet layout — stacked about/community grids, 2-col services |
| `< 768px` | Mobile layout — hamburger nav, single-column everything |
| `< 480px` | Small mobile — tighter padding, hero stats wrap to 2-col |

---

## ♿ Accessibility

- All sections have `aria-labelledby` pointing to their headings
- Navigation has `role="navigation"` + `aria-label`
- Hamburger button has `aria-expanded` toggled programmatically
- Mobile menu has `role="dialog"` + `aria-label`
- Decorative SVGs marked `aria-hidden="true"`
- Pipeline has `role="img"` with descriptive `aria-label`
- Form toast uses `role="alert"` + `aria-live="polite"`
- Colour contrast meets WCAG AA for all text

---

## 🔍 SEO

- Fully descriptive `<title>` and `<meta name="description">`
- Open Graph meta tags (`og:title`, `og:description`)
- Keyword meta tag for search discovery
- Inline SVG favicon via `<link rel="icon" type="image/svg+xml">`
- Single `<h1>` per page, logical heading hierarchy (`h1` → `h2` → `h3`)
- Semantic landmark elements throughout

---

## 🧱 Brand Identity

### IDR Logo

The IDR icon is a hand-crafted inline SVG depicting a **3D isometric cube** — a deliberate design metaphor:

- **Cube form** → layered, structured thinking required in risk management
- **Orange gradient top face** → innovation, energy, visibility
- **Dark side faces** → depth, seriousness, regulated environments
- **Alert triangle accent** → risk awareness and alertness
- **Dark rounded-rectangle container** → institutional authority

### Logo Files

| File | Use Case |
|------|----------|
| `idr-logo-icon.svg` | Favicon, app icons, avatar, standalone mark |
| `idr-logo-full.svg` | Email headers, documents, print, full-width branding |

---

## 📦 Frameworks & Standards Referenced

The site content references the following real-world frameworks:

| Framework | Type |
|-----------|------|
| NIST CSF | Cyber security framework (US) |
| ISO 27001 | Information security management (international) |
| NIS2 | EU network and information systems directive |
| DORA | EU digital operational resilience act (financial) |
| UK Cyber Strategy | UK government cyber resilience framework |
| NCSC Guidance | UK National Cyber Security Centre guidance |

---

## 🔮 Potential Future Enhancements

- [ ] Add a **Blog / Insights** section with article cards
- [ ] Integrate a **real form backend** (e.g. Formspree, Netlify Forms)
- [ ] Add a **Programmes** page detailing course offerings
- [ ] Implement a **Cookie consent** banner (GDPR compliance)
- [ ] Add **dark/light mode toggle**
- [ ] Integrate a **LinkedIn embed** for social proof
- [ ] Add **structured data / JSON-LD** for rich search snippets

---

## 📝 License

This project was created as an assignment deliverable for **AKOIN**.  
All content, copy, and brand materials relate to the fictional/proposed **Institute of Digital Risk (IDR)**.

---

<div align="center">

Built with 🔶 by the IDR team · © 2026 Institute of Digital Risk

</div>
