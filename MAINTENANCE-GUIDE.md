# Karthick P — Portfolio maintenance guide

Version 21 • React + Vite + plain CSS + JavaScript

This is your complete, editable website. Keep the source ZIP as a backup. You own the code and can maintain it in VS Code. No Java backend, Oracle server, Docker, or paid hosting is required for this portfolio. Your separately hosted projects may have their own requirements.

## 1. Open and run on Windows

**Quick visual preview (no installation):** extract the Chrome preview ZIP and double-click `index.html`. It contains the generated HTML, CSS, JavaScript, profile image and technology icons. This is a preview, not the editable React project.

**For development:** install VS Code and a compatible Node.js LTS release (Node 22, for example). Extract the full source ZIP. In VS Code choose File → Open Folder → `karthick-portfolio`. Open Terminal → New Terminal. Ensure you are in the folder containing `package.json`.

```powershell
node -v
npm -v
npm install
npm run dev
```

`npm install` downloads dependencies (internet required). `npm run dev` starts the Vite development server. Open the Local URL it prints, usually `http://localhost:5173/`. Save files with Ctrl+S; Vite refreshes the browser. Stop the server with Ctrl+C. You normally run `npm install` only on first setup or after changing dependencies.

If PowerShell blocks npm.ps1, choose Command Prompt in the VS Code terminal or use `npm.cmd install` and `npm.cmd run dev`. If `node` is not recognized, install Node and reopen VS Code. If package.json is not found, open the correct project folder. If the default port is busy, use the URL printed by Vite.

## 2. Folder structure and purpose

```text
karthick-portfolio/
├── src/
│   ├── data.js                Personal content and data arrays
│   ├── view.js                Portfolio layout and section markup
│   ├── styles.css             Colors, layout, responsiveness, CSS animations
│   ├── interactions.js        Theme, filtering, navigation, scroll animations, email form
│   ├── experience-dates.js    Month/year formatting and duration calculation
│   └── main.js                React entry point
├── public/
│   ├── images/
│   │   ├── profile.webp       Your actual portrait
│   │   ├── favicon.svg        Browser tab logo
│   │   └── skills/            11 local SVG technology icons + attribution
│   └── resume.pdf             You will add this later (not included yet)
├── scripts/
│   └── export-html.mjs        Generates standalone HTML preview
├── .github/workflows/
│   └── deploy.yml             GitHub Pages deployment workflow
├── .gitignore                 Excludes dependencies, generated build and env files
├── index.html                 Main HTML entry, title, SEO description, favicon
├── package.json               Dependencies and npm scripts
├── vite.config.js             Vite configuration; relative base for hosting
├── portfolio-preview.html     Generated output; do not edit as source
├── README.md                  Project overview and notes
└── MAINTENANCE-GUIDE.md        This guide
```

The project may include empty organizational folders (`assets/`, `src/components/`); they are not used by the current application.

## 3. How the website works

`index.html` provides a root element. `src/main.js` imports React, creates a React root, calls `Portfolio(React.createElement)` and imports CSS. `src/view.js` builds the layout using a shared element factory (`el`) instead of JSX; it uses `profile` imported from `src/data.js`. `src/interactions.js` initializes browser event listeners after React renders, and returns cleanup functions. `src/experience-dates.js` calculates dates from the experience entries. Vite serves the `public` directory and bundles the application for production. The HTML exporter uses the same `Portfolio` layout with a separate HTML element renderer and includes CSS/JS directly. The standalone file does not run the React runtime.

## 4. The main editing file: src/data.js

Open `src/data.js`. It contains `export const profile = { ... }`. In JavaScript, properties use `key: value`, text must stay inside quotes, and arrays use square brackets. Keep commas between entries. All examples below are **illustrative syntax**, not new facts about you. Substitute your real details and URLs. Do not replace your entire file with a single snippet.

| What to update | Search in src/data.js |
|---|---|
| Name and initials | `name:`, `initials:` |
| Professional title | `role:` (top-level profile) |
| Current job/company | `job:`, `company:` (top-level profile) |
| Location | `location:` |
| Main headline | `headline:` (use `\n` for a second line) |
| Home introduction | `intro:` |
| About Me | `about:` |
| Profile photo | `photo:` |
| Resume PDF | `resume:` |
| Contact email | `email:` |
| Social URLs | `instagram:`, `github:`, `linkedin:` |
| Technical skills | `skills:` |
| Work experience | `experience:` |
| School and college | `education:` |
| Certificates | `certifications:` |
| Projects | `projects:` |

Your present name is Karthick P, with no dot after P. Your latest education marks are college 75%, XII 78%, X 70%. Update the top-level job AND its matching experience record when changing employers. If changing your name, role or branding, review the about/intro text, metadata in `index.html`, HTML exporter metadata, favicon, and the resume download filename in `src/view.js` too.

## 5. Profile image and resume

Photo: replace `public/images/profile.webp` with your new WebP photo using that filename, or put another image in `public/images/` and set `photo: './images/new-photo.jpg'`. The approved photo shape and hover effects do not need to change. CSS: search `.portrait-wrap`, `.portrait-img`, `portrait-spin`, `portrait-sweep` in `src/styles.css`.

Resume:
1. Copy your actual PDF into `public/` and name it `resume.pdf`.
2. In `src/data.js`, change `resume: ''` to `resume: './resume.pdf'`.
3. Save and test both View PDF and Download resume.

The resume button opens/downloads the real file. The animation is CSS, not fake download progress. If you export a new offline preview, copy `public/resume.pdf` alongside `portfolio-preview.html` (or use Vite).

## 6. Experience and education

Fill the actual start/end dates as `YYYY-MM` (year and month). Example only:

```js
{ role: 'Your job title', company: 'Your company',
  startDate: '2025-06', endDate: 'Present',
  description: 'Describe your actual responsibilities.' }
```

Use `endDate: '2025-12'` for a finished role. `experienceDates()` in `src/experience-dates.js` calculates elapsed calendar months; it does not guess exact days. The ongoing role updates when the React app opens. Unknown dates stay blank. The current layout labels an ongoing entry CURRENT ROLE and a completed entry INTERNSHIP; if you add a completed full-time position, edit that label logic in `src/view.js` to distinguish employment type correctly.

Education entry example (college record already exists):

```js
{ degree: 'Bachelor of Computer Science and Engineering',
  school: 'Saveetha Engineering College',
  year: '', score: '75%' }
```

Fill `year` with the real passing year or a year range. No need to modify CSS. Add education entries in the intended order; the current renderer assigns College, HSC and SSLC labels by the first three positions. Adjust the label logic if you add other qualifications.

## 7. Add technical skills and icons

In `src/data.js`, edit a category's `items` array. Example: `items: ['Java', 'Spring Boot', 'REST APIs', 'Maven']` (add Maven only if you know it). Cards, filters and count are generated automatically from this data.

For a new Maven logo, place a properly licensed SVG at `public/images/skills/maven.svg`. In `src/view.js`, find `const skillArtwork` and add `Maven: ['maven.svg', 'MV'],` inside the object. The first value is the local filename; the second is the fallback text. All 11 existing icons are local, including the generic REST APIs symbol and simplified Spring Boot, Oracle and MySQL illustrations. Do not remove attribution. New icons may need a custom color rule: search `[data-tech=` and `--glow-a` in `src/styles.css`. The hero's moving tech strip uses a separate `const tools` array and corresponding `tech-mark` symbols in `src/view.js`; update that array and symbol list too if you want the new skill in the strip.

## 8. Add projects

In `src/data.js`, add a new object after the existing QKD entry in the `projects` array. Separate objects with commas. Example only (replace every placeholder):

```js
{
  name: 'Your new project',
  category: 'FULL STACK',
  description: 'Explain the problem and features you implemented.',
  stack: ['Java', 'React', 'MySQL'],
  github: 'https://github.com/YOUR-USERNAME/YOUR-REPO',
  demo: '',
  image: './images/new-project.png',
  note: ''
}
```

Save the screenshot to `public/images/new-project.png` before referring to it. `github` is the source repository. `demo` is the full deployed HTTP(S) URL; leave it empty until a deployment exists. Your project does not become live merely because you enter a URL. The new card is generated automatically. The current blank-image fallback is the QKD concept illustration, so supply a real image for unrelated projects (or create a generic placeholder in `src/view.js`). Verify both links.

## 9. Add certificates and social links

Edit the existing `certifications` entry:

```js
{ name: 'Java Full Stack Development', issuer: '', url: '' }
```

Fill the actual issuer and public HTTPS certificate or verification URL. Use a link that recruiters can view without your login. Add more objects for additional certificates. The button stays disabled until a valid HTTP(S) URL is provided. A local PDF is not accepted by the current certificate link check; host it at a suitable public URL or adapt the rendering logic deliberately.

For Instagram, set `instagram: 'https://www.instagram.com/YOUR_USERNAME/'` with your real handle. The configured email is `karthickxyz2003@gmail.com`. The form in `src/interactions.js` uses `mailto:` to prepare an email in the visitor's email application; it does not automatically send email or collect messages on a server. Email is public when deployed. Never put passwords or API secrets into client-side source code.

## 10. Design and animation code map

Use Ctrl+F in the specified file to find the selector/function. CSS is compact; use VS Code's Format Document if you prefer readable formatting. No additional animation framework is required.

| Feature | File | Search term |
|---|---|---|
| Brand logo and menu structure | view.js | `const nav` |
| Header shape and navigation | styles.css | `.topbar` |
| Floating Glide + Underline | styles.css | `.nav-glide-pill`, `--nav-speed` |
| Moving highlight/scroll tracking | interactions.js | `initGlideNavigation` |
| Dark/light mode | styles.css + interactions.js | `:root`, `data-theme`, `toggleTheme` |
| Hero layout and entrance | styles.css | `.hero`, `@keyframes appear` |
| Profile animation | styles.css | `.portrait-wrap`, `portrait-spin`, `portrait-sweep` |
| Moving skill strip | view.js + styles.css + interactions.js | `stripGroup`, `.strip-track`, `toggleMotion` |
| Skills filter and logo loading | interactions.js | `filterSkills`, `updateLogo` |
| Skill cards and logo dimensions | styles.css | `.technology-card`, `.brand-logo` |
| Color-based hover glow | styles.css | `--glow-a`, `.technology-card:hover` |
| Experience/Education timeline | styles.css | `.timeline-item`, `.experience-meta` |
| Scroll reveal and replay | interactions.js | `initPremiumScrolling`, `replayOnUp` |
| Scrolling progress indicator | styles.css + interactions.js | `.scroll-progress`, `progress` |
| Project layout | styles.css | `.project-card` |
| Certificate button | view.js + styles.css | `const credentials`, `.certificate-link` |
| Resume shine + arrow | styles.css | `.resume-download`, `.download-icon` |
| Contact form | view.js + interactions.js | `const contact`, `sendDraft` |
| Responsive layout | styles.css | `@media(max-width:` |
| Accessibility motion settings | styles.css + interactions.js | `prefers-reduced-motion` |

Colors: the main dark accent is `--accent:#d4edb4` in `:root`. The light theme has a separate accent in `html[data-theme=light]`. If changing the accent, also inspect hardcoded portrait and brand gradient colors. Preserve readable contrast in both modes. For animation speed, search `--nav-speed` (320ms) or `duration:650` in the scrolling function. Scroll replay resets elements only when they are fully below the viewport while scrolling upward, preserving visible content.

## 11. Refresh the preview and production build

After editing, keep the source files as the authority. To regenerate the standalone file:

```powershell
npm run export:html
```

Open `portfolio-preview.html` in Chrome. The existing portrait and mapped skill SVGs are embedded automatically. Other newly referenced images/files may need to be copied from `public` alongside the HTML, or viewed using the Vite server. Do not make edits to the exported HTML that you expect to persist in React.

For deployment:

```powershell
npm run build
npm run preview
```

The build creates `dist/`. Preview serves that production output locally. Test links, images, mobile layout, dark/light modes, skill filters, scroll animations (scroll down, up, down), email draft, certificate and resume before publishing.

## 12. GitHub Pages hosting and future updates

The ZIP includes `.github/workflows/deploy.yml` with a build/deploy workflow and `vite.config.js` using relative paths. Create a public GitHub repository, for example `portfolio`. Upload the contents of the extracted project folder (including hidden `.github` and `.gitignore`), not a ZIP file or `node_modules`. If using Git locally, initialize and push from the project folder with your actual repository URL. Example for a new empty remote:

```powershell
git init
git add .
git commit -m "Create professional portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

Install Git first if needed, and authenticate with your own GitHub account. Never share your token. In GitHub repository Settings → Pages, choose GitHub Actions as the deployment source. The included workflow runs on push to `main` (or manual execution). Check the Actions tab and the Pages URL after the workflow succeeds. Your separately deployed QKD project and its database are not hosted by this static portfolio workflow.

For future updates, change the source in VS Code, save, test, commit and push:

```powershell
git add .
git commit -m "Update portfolio details"
git push
```

After successful deployment, refresh the published website. GitHub may change its UI; consult its Pages documentation if menus differ. No GitHub repository was created or deployed as part of this delivery.

## 13. Before publishing — still pending

- Instagram profile URL
- Actual resume PDF
- Employment and internship month/year dates
- Education passing years
- Certificate issuer and public URL
- Actual QKD screenshot and live deployment URL
- Confirm public email, social URLs, and all claims

The full production React build requires npm dependencies. The offline preview can be generated with Node alone. See the delivery message for tests actually completed. Keep a backup of the source ZIP before making major changes.
