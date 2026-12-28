# Saumya Kushwaha - Portfolio

My personal portfolio website, showing my education, skills, internships, projects and certifications.

Live site: https://saumya-portfolio-lac.vercel.app/

## Features

- Responsive layout for desktop, tablet and mobile
- Dark and light theme
- Navigation that highlights the current section
- Project filters, search and a details popup
- FlowForge highlight with an animated workflow diagram
- Internship timeline with certificate links
- Floating contact bar with a share button
- Scroll animations, reduced when the device asks for less motion

## Built with

- React
- Vite
- Plain CSS
- React Icons
- Vercel for hosting

## Run locally

You need Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/saumya-2005/saumya-portfolio.git
cd saumya-portfolio
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
public/                 Photo and resume
src/
  components/           Page sections and shared UI
  data/portfolio.js     Profile, experience, projects and certificates
  App.jsx               Page layout
  index.css             Styles and themes
  useAnimations.js      Scroll animations
```

## Updating content

Most details are in `src/data/portfolio.js`. The FlowForge highlight is edited in `src/components/Spotlight.jsx`.

After a change, push it to GitHub and Vercel redeploys the site:

```bash
git add .
git commit -m "Update portfolio"
git push
```

## Contact

- Email: saumyakushwaha1601@gmail.com
- LinkedIn: https://linkedin.com/in/saumya-kushwaha-691457301
- GitHub: https://github.com/saumya-2005
