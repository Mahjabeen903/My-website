# Mahjabeen — Academic Portfolio Website

A multi-page personal academic website built with **plain HTML, CSS, and vanilla JavaScript** (no frameworks, no build step required for hosting).

## File Structure

- `index.html` — Home page (Hero with interactive Gradient Descent simulation, animated Stats strip, Highlights Carousel, Areas of Interest, Skills Marquee, Selected Projects, Learning Timeline, Goals, Contact CTA)
- `cv.html` — Web Curriculum Vitae with Print / Save PDF button
- `projects.html` — Full project list with topic filter buttons
- `courses.html` — Coursework table with subject-domain filter
- `certifications.html` — Verified certificates gallery with inspect modal & study timeline
- `artifacts.html` — Filterable showcase of AI applications, mathematical models, and analytics artifacts
- `lab/index.html` — Project Lab with 4 interactive vanilla JS tools and simulations:
  1. EOQ & Reorder-Point Calculator
  2. Moving Average & Exponential Smoothing Demand Forecaster (HTML5 Canvas)
  3. Ordinary Least Squares Linear Regression Playground (interactive Canvas)
  4. Monte Carlo π & Convergence Simulator (animated Canvas)
- `contact.html` — Contact form (`mailto:` fallback or Formspree), email, and academic profile links
- `styles.css` — Shared responsive stylesheet with Oxford Navy & Cobalt light/dark theme tokens, animations, and print rules
- `script.js` — Centralized `SITE_CONFIG` data object, navigation/theme logic, Hero simulation, and Project Lab tools
- `favicon.svg` — Vector monogram icon

## How to Edit Your Content

Open `script.js` and edit the `SITE_CONFIG` object at the top of the file:

1. **Profile & Contact (`SITE_CONFIG.profile`)**: Update `title`, `university`, `cityCountry`, `email`, or optionally set `cvPdfUrl` or `formspreeAction`.
2. **Academic Links (`SITE_CONFIG.socialLinks`)**: Update URLs for LinkedIn and GitHub.
3. **Stats Strip (`SITE_CONFIG.stats`)**: Replace `"[#]"` placeholders with exact counts.
4. **Projects, Courses & Certifications**: Update `projects`, `artifacts`, `certificates`, `courses`, and `learningTimeline` inside `SITE_CONFIG`.
5. **Metadata**: Update `<meta name="description">`, Open Graph tags, and JSON-LD `Person` block in `<head>` if your university name or domain URL changes.

## Deploy to GitHub Pages

1. Create a new repository on GitHub (for example, `yourusername.github.io` or `academic-portfolio`).
2. Upload the static site files (`index.html`, `cv.html`, `projects.html`, `courses.html`, `certifications.html`, `artifacts.html`, `contact.html`, `lab/index.html`, `assets/`, `styles.css`, `script.js`, `favicon.svg`, `.nojekyll`) to the root of the `main` branch.
3. In your GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Wait 1–2 minutes and open your published GitHub Pages URL. Because all links are relative, the site works both at a root domain and in a repository subpath.
