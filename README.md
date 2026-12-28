# Matam Eranna Swamy — Developer Portfolio

Personal recruiter-focused portfolio website built for **Matam Eranna Swamy** (Full Stack Developer & AI-Integrated Developer), showcasing internship experience, full-stack projects, technical skills, education, certifications, and direct hiring contact options.

## Highlights

- **Recruiter-First Hero Section**: Open-to-Work status badge, animated role typing (`Full Stack Developer`, `React Developer`, `AI-Integrated Developer`), scannable stats, direct **Download Resume** CTA, social links, and an arch-framed portrait with floating tech badges.
- **Sticky Navigation & Mobile Drawer**: Quick section jump links, mobile menu, and a persistent **Resume** download button.
- **Continuous Skills Marquee**: Infinite scrolling strip featuring `HTML`, `CSS`, `JavaScript`, `React`, `Node.js`, `Express`, `Python`, `MongoDB`, and `MySQL`.
- **About & Technical Skills**: Circular portrait frame, location/degree/email/availability cards, 4 categorized skill cards (`Frontend`, `Backend`, `Databases`, `AI & Tools`), and core specialties.
- **Experience Timeline**: 6-month **AI-Integrated Full Stack Development Intern** experience at *Spheronix Technology Pvt. Ltd.*
- **Featured Projects**:
  - **AI Skill Scanner – Student Learning Platform** (`HTML`, `CSS`, `JavaScript`, `Python`, `Node.js`, `Express.js`, `MongoDB`)
  - **PG Finder – Accommodation Search Platform** (`HTML`, `CSS`, `JavaScript`, `Node.js`, `Express.js`, `MongoDB`)
- **Education, Certifications & Leadership**: B.Tech CSE (Data Science), Intermediate, Secondary School, ExcelR/APSCHE & NPTEL (IIT Roorkee) certifications, and National-Level Tech Hackathon Marketing Team Lead role.
- **Direct Contact**: Clickable `mailto:` and `tel:` actions, one-click email copy button, and a contact form.

## Tech Stack

- **Frontend**: React `^18.3.1`, Vite `^5.4.11`
- **Styling**: Tailwind CSS `^3.4.15`, PostCSS, Autoprefixer
- **Animations & Icons**: Framer Motion `^11.15.0`, Lucide React `^0.460.0`
- **Typography**: `Space Grotesk` (headings), `Inter` (body), `JetBrains Mono` (labels)

## Project Structure

```text
.
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── resume.pdf
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── data/
    │   └── portfolioData.js
    └── components/
        ├── About.jsx
        ├── Contact.jsx
        ├── EducationAndCerts.jsx
        ├── Experience.jsx
        ├── Footer.jsx
        ├── Hero.jsx
        ├── Leadership.jsx
        ├── MagneticButton.jsx
        ├── Navbar.jsx
        ├── PortraitFrame.jsx
        ├── Projects.jsx
        ├── SectionHeading.jsx
        ├── Skills.jsx
        └── SkillsMarquee.jsx
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ujwal90144-cpu/swamy.ujju.git
cd swamy.ujju
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### 4. Build for production

```bash
npm run build
npm run preview
```

## Customization

All personal URLs and asset paths are managed in one place:

| Item | Where to Update |
| --- | --- |
| Profile photo | Place your image at `public/profile.jpg` (or update `REPLACEABLE_ASSETS.photoUrl` in `src/data/portfolioData.js`) |
| Resume PDF | Replace `public/resume.pdf` (or update `REPLACEABLE_ASSETS.resumeUrl` in `src/data/portfolioData.js`) |
| GitHub & LinkedIn links | Update `REPLACEABLE_ASSETS.githubUrl` and `REPLACEABLE_ASSETS.linkedinUrl` in `src/data/portfolioData.js` |
| Project live & repo links | Update `liveUrl` and `githubUrl` inside `PROJECTS` in `src/data/portfolioData.js` |

## Deployment

The production build outputs static assets to `dist/` via `npm run build` and can be deployed directly to **Vercel**, **Netlify**, or **GitHub Pages** (Build command: `npm run build`, Output directory: `dist`).

## Contact

- **Name**: Matam Eranna Swamy
- **Email**: [ujwal90144@gmail.com](mailto:ujwal90144@gmail.com)
- **Location**: Kurnool, Andhra Pradesh, India
