# Karthick P — Portfolio

A responsive, dark-minimal personal portfolio with a light theme option. Built with React and Vite, no backend required. The project uses native CSS and shared view components. Most personal content lives in `src/data.js`. See `MAINTENANCE-GUIDE.md` for a complete map of source files and editing examples.

## Preview now
Open `portfolio-preview.html` directly in Chrome or Edge. This is a standalone HTML rendering of the shared layout with working navigation and theme switching, not the React runtime. No installation is needed.

## Run the React project (Windows)
1. Install Node.js 22 LTS (or a compatible newer LTS version) from https://nodejs.org/.
2. Extract this ZIP and open the `karthick-portfolio` folder in VS Code.
3. Open Terminal and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite (usually http://localhost:5173).
5. Run `npm run build` to generate `dist/`, or `npm run preview` to serve the built version.

## Update personal details
Edit `src/data.js`:
- Your uploaded portrait is included in `public/images/profile.webp`; `photo` in `src/data.js` points to it. Replace the image to update your portrait.
- Add your resume at `public/resume.pdf` and set `resume: './resume.pdf'`.
- Your supplied email is configured; add your Instagram profile URL in `instagram`, confirm your social links, and fill in each education entry (college, 12th, 10th), including institution, year (or a date range) and marks/CGPA. Education uses the same vertical timeline as work experience. Also fill in employer dates and certificate issuer.
- Save a real project screenshot at `public/images/qkd.png` and set the project's `image: './images/qkd.png'`. Until then the QKD diagram is explicitly a conceptual visual.
- Add your deployed project’s full HTTPS URL in `demo`, and add additional project objects to the `projects` array. Each project shows a **Live Demo** button next to **Source code**. Without a valid HTTP(S) URL, the demo button is disabled and marked pending; once configured, it opens the deployed application in a new tab. The portfolio does not deploy the QKD application itself.
- Review the skills and work history before publishing. The missing resume and Instagram URL are marked as pending (Instagram is inactive until configured). With the configured email, the contact form opens a pre-filled email draft in the visitor’s email app; it does not send messages automatically or use a backend. Resume buttons activate once the PDF path is set. The moving technology strip has a pause button and respects reduced-motion preferences.
- The uploaded monochrome photo replaces the original monogram placeholder. The existing portrait frame and effects are retained.

Run `npm run export:html` to refresh `portfolio-preview.html` after editing. The bundled profile photo and skill icons are embedded. For other local assets (resume PDF, added project screenshots), use the Vite app or copy the relevant files/folders from `public/` next to the exported HTML before opening it.

### Experience dates
For each entry in `experience` in `src/data.js`, set `startDate` and `endDate` in `YYYY-MM` format. Use `endDate: 'Present'` for an ongoing role. Leave unknown dates empty. Example (illustrative only): `startDate: '2024-06', endDate: '2025-08'` displays **Jun 2024 – Aug 2025 · 1 year 2 months**. Duration uses elapsed calendar months because exact days are not provided. The React app calculates current-role duration when opened; rerun the HTML exporter to refresh the standalone preview after editing dates or as time passes.

## Free hosting with GitHub Pages
Create a GitHub repository, upload the project files (not node_modules), and make sure the default branch is `main`. In the repository choose Settings → Pages → Build and deployment → Source → GitHub Actions. The included `.github/workflows/deploy.yml` builds and publishes the Vite output. Push to main or manually run the workflow under Actions. The URL appears in Settings → Pages after a successful deployment. No Docker or database is needed for the portfolio itself.

## Structure
- `src/data.js`: personal information and project data
- `src/view.js`: reusable view components
- `src/styles.css`: design and responsive layout
- `src/interactions.js`: menu, theme, and active navigation
- `src/main.js`: React entry point
- `public/images/`: portrait and project images
- `scripts/export-html.mjs`: offline preview exporter
- `.github/workflows/deploy.yml`: GitHub Pages deployment

## Project information sources
QKD project description: https://github.com/karthick-2003-coder/Encrypt-Decrypt-using-QKD
Social links: https://github.com/karthick-2003-coder

The React production build requires npm dependencies. The offline HTML preview can be generated without them.

### Interactive technical toolkit
The Skills section has category filter buttons, a live technology count, responsive technology cards and reduced-motion-compatible transitions. Skills are controlled by `profile.skills` in `src/data.js`. The icon mapping is in `src/view.js` (`skillArtwork`). All 11 SVGs are bundled in `public/images/skills/` and embedded in the standalone preview. No CDN or internet connection is required. Readable short labels appear if a file is missing. See `public/images/skills/ATTRIBUTION.md` for artwork attribution; some icons are illustrative rather than official brand assets.

### Color-based hover effects (v8)
The reference video's rotating luminous border is adapted to the sage-green theme for buttons, filters, project, portrait and resume cards. Technology cards use individual brand-inspired accent gradients, with a neutral idle state. Buttons also have keyboard-focus glow and a subtle pressed state. Disabled links do not glow, and reduced-motion preferences disable animation. Customize the `--glow-a`, `--glow-b` and `--glow-c` values near the end of `src/styles.css`. Hover effects are intended for mouse/trackpad devices; touch controls retain their normal layout and pressed state.

### Resume download animation (v9)
The resume download button has a one-pass light sweep and gently bouncing download icon on mouse hover or keyboard focus (when enabled). The effect uses the existing sage-green theme and respects reduced-motion preferences. The disabled button allows a visual hover preview while the resume is pending; it cannot download a file until `profile.resume` points to the actual PDF. No simulated download completion is displayed.

### Combined premium scrolling (v12)
Integrated the approved Style 06 preview into the React application and standalone export. Sections reveal as they enter the viewport: slide for About, sequential timelines, staggered skills, project zoom, resume fade-up and contact blur. A sage-green progress bar follows scroll position in both themes. When scrolling upward, sections fully below the viewport are reset so their entrance effects replay on the next downward scroll, without refreshing. Visible content does not disappear while being read. Keyboard focus, printing and reduced-motion preferences expose content without waiting for an animation. Existing hover effects and skill-filter animations remain independent.

### Floating Glide + Underline navigation (v13)
The approved Style 05 replaces the static navigation highlight with a moving sage-green pill and glowing underline. Hover and keyboard focus move the indicators; leaving the menu restores the active section. Clicking a link or scrolling updates the active navigation item. The effect uses existing theme variables, works with the mobile dropdown, and falls back to a static active highlight for reduced motion. The main portfolio has no animation-studio controls.

### Certificate links (v15)
Each certification now has a View certificate button. In `src/data.js`, set the `url` field in the corresponding `profile.certifications` entry to the actual public HTTP(S) certificate or credential verification URL. The link opens in a new tab. If no URL is configured, a disabled button and pending label are shown. Add further entries to the same array as needed.

### Version 17
Education timeline now includes the supplied degree, college and school names and percentages. Passing years are optional and hidden until supplied in `src/data.js`.

### Version 19
Added Instagram to hero and contact links. Set `profile.instagram` to your public HTTPS Instagram profile URL to activate both links. The supplied email enables mailto links and the email draft form; no email is sent automatically. The email address is visible on the public website if deployed.

### Version 20
Removed decorative numbering from section labels and project cards, simplified the labels, and removed the portrait header. The portrait frame, photo and existing effects are retained.

### Final handover (v21)
Offline technology icons are included. See `MAINTENANCE-GUIDE.md` for step-by-step Windows setup, source code map, editing examples, animation locations and GitHub Pages deployment/update instructions.
