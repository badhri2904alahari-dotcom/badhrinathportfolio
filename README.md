# Alahari Badhrinath - Personal Portfolio Website

A modern, premium, and fully responsive personal portfolio designed to showcase academic accomplishments, technical skills, certifications, and project milestones in Artificial Intelligence, Machine Learning, Data Analytics, and Web Development.

Developed following a **Luxury Minimal** design system with a Cream, Black, and White color palette inspired by Apple's clean aesthetic.

---

## 📂 Project Structure

```
BADHRINATH PORTFOLIO/
├── index.html
├── assets/
│   ├── css/
│   │   ├── style.css        # Main stylesheet & variables
│   │   ├── responsive.css   # Viewport breakpoints (1440px - 375px)
│   │   └── animation.css    # Custom keyframes & interactive glows
│   ├── js/
│   │   ├── app.js           # Core layout modules, modals & lightboxes
│   │   ├── darkmode.js      # LocalStorage-based theme state switcher
│   │   ├── particles.js     # Geometric dynamic background lines config
│   │   ├── scroll.js        # Sticky headers, scrollspies & counters trigger
│   │   └── typing.js        # Subtitle typewriter animation config
│   ├── images/
│   │   ├── profile.jpg      # Alahari Badhrinath Portrait
│   │   ├── projects/        # AI, ML, and Web design previews
│   │   │   ├── healthhygiene.jpg
│   │   │   ├── spam.jpg
│   │   │   └── jobspace.jpg
│   │   └── certificates/    # Credentials preview images
│   │       ├── ibm-sql.jpg
│   │       ├── deloitte-nlp.jpg
│   │       └── intellipaat-da.jpg
│   ├── resume/
│   │   └── resume.pdf       # Printable professional curriculum vitae
│   └── logo/
│       └── logo.svg         # Elegant 'AB' vector brand identity monogram
└── README.md
```

---

## 🎨 Theme Specs (Luxury Minimal)

- **Cream (Primary Bg - Light)**: `#F8F5F0`
- **Dark Gold (Accent)**: `#D6B36A`
- **Muted Gray (Labels)**: `#888888`
- **Jet Black (Primary Bg - Dark / Typography)**: `#111111`
- **Ice White (Text - Dark)**: `#FFFFFF`
- **Typography Fonts**:
  - Headings: `Playfair Display` (weight 700)
  - Body Copy: `Poppins` (weight 400, 500)
  - Interactive / Buttons: `Outfit` (weight 600)

---

## 🚀 Features & Interactions

- **Responsive Breakdown**: Supports Ultra Wide, Desktop, Laptop, Tablet, and Mobile viewports natively (Breakpoints at `1440px`, `1200px`, `992px`, `768px`, `576px`, `375px`).
- **Preloader & Smooth Transitions**: Interactive preloader and custom scrollbars.
- **Dark / Light Mode**: Dynamic CSS variable mapping with transition fades and localStorage theme persistence.
- **Scrollspy Navigation**: Header dynamically updates links based on viewport scroll sections.
- **Mouse Glow & Cursor Trail**: Subtle graphic feedback tracking cursor movements.
- **Dynamic Typing Effect**: Cycles designations using `Typed.js`.
- **Background Physics**: Fluid connection points utilizing `Particles.js`.
- **Animated Counters**: Scroll-triggered numeric increments in the About statistics panel.
- **3D Tilt Project Cards**: Immersive movement mapping using `Vanilla Tilt.js`.
- **Project Detail Modals**: Custom inline popup summaries with description and source files links.
- **Certificate Lightbox**: Inspect credentials dynamically in a zoomable lightbox overlay.
- **Inline Resume Visualizer**: HTML Frame preview for PDF alongside instant download hooks.
- **Client Form Validation**: Inline Javascript field-checks matching regex patterns.

---

## 🛠️ Third-Party Libraries

We load optimized CDN structures for maximum page load efficiency:
1. **Google Fonts** (Poppins, Playfair Display, Outfit)
2. **Remix Icons & Font Awesome** (Sleek line vectors)
3. **Animate On Scroll (AOS)** (Scroll reveal triggers)
4. **GSAP** (Smooth micro-animations)
5. **Typed.js** (Sub-header typewriter animation)
6. **Particles.js** (Hero canvas points)
7. **Vanilla Tilt.js** (3D tilt panels)

---

## 🔧 Maintenance Guide

### Updating the Profile Picture
Replace the file located at:
`assets/images/profile.jpg`

### Updating the Resume Document
Replace the file located at:
`assets/resume/resume.pdf`

### Adding or Modifying Projects
1. Add new thumbnail images to `assets/images/projects/`.
2. Insert a project card in the `#projects` section inside `index.html`.
3. Add the project detailed meta object (description, links, tech list) into `projectModals` inside `assets/js/app.js`.

### Adding Certifications
1. Place a certificate preview image inside `assets/images/certificates/`.
2. Add a cert card markup structure under the `#certifications` block in `index.html`. The lightbox handles the opening sequence automatically.

---

## 🌐 Deployment Guidelines

### GitHub Pages
1. Create a public repository on GitHub.
2. Initialize git inside this folder: `git init`, `git add .`, `git commit -m "Initial commit"`.
3. Add origin and push: `git remote add origin <repo-url>`, `git push -u origin main`.
4. Navigate to **Settings → Pages** in your repository.
5. Under **Build and deployment**, select **Deploy from a branch** and set the source branch to `main`.
6. Save and wait 1–2 minutes. Your website will be live at `https://<username>.github.io/<repo-name>/`.
