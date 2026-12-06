# Dilbar Amrahova | Portfolio

Personal portfolio of Dilbar Amrahova, a Frontend Software Engineer working with React, TypeScript and Next.js.

Live site: https://diberamrahova-portfolio.netlify.app/

## Features

- Single-page layout: Hero, About, Skills, Experience, Education and certifications, Projects, Contact
- Dark theme by default with a light/dark toggle (choice is saved in `localStorage`)
- Animated hero with a typing roles line, a scrolling skills marquee, count-up stats and a scroll-drawn experience timeline
- Cursor-following glow on cards and scroll-reveal animations (respects `prefers-reduced-motion`)
- Contact form that sends email through EmailJS, with inline validation and status messages
- Downloadable CV (`public/DilberAmrahovaCV.pdf`)
- Custom 404 page for any path other than `/`
- Open Graph and Twitter Card tags with a 1200x630 preview image for link sharing
- Fully responsive, with a mobile menu

## Tech stack

- [React 18](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) for animation
- [react-type-animation](https://www.npmjs.com/package/react-type-animation) for the typing effect
- [React Icons](https://react-icons.github.io/react-icons/)
- [EmailJS](https://www.emailjs.com/) for the contact form

## Getting started

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check and build to dist/
npm run preview   # preview the production build
npm run lint      # run ESLint
```

## Project structure

```
public/                 Static files: photo, CV, icons, og-image.png, _redirects
src/
  App.tsx               Shows Home on "/" and the 404 page on any other path
  pages/
    Home.tsx            Page layout and background
    NotFound.tsx        Custom 404 page
  components/           One file per section plus shared pieces
                        (Header, ThemeToggle, Reveal, SectionHeading, ...)
  constant/data.tsx     All site content: skills, experience, education,
                        certifications, projects, contact links, nav links
  index.css             Design tokens, shared component classes, light theme
tailwind.config.js      Fonts and animation keyframes
index.html              Meta tags, Open Graph tags, loader, theme bootstrap script
```

## Updating the content

Most changes happen in `src/constant/data.tsx`:

| To change | Edit |
| --- | --- |
| Skills and the marquee | `skillGroups` |
| Work history | `experienceData` (each `description` is a list of bullet points) |
| Education | `educationData` |
| Certifications | `certificationsData` |
| Projects | `projectsData` (add the screenshot to `public/`) |
| Email, LinkedIn, GitHub | `connectionData` |
| Navigation | `navLinks` |

Other files to know:

- About text and stats: `src/components/AboutMe.tsx`
- Hero text and typing roles: `src/components/HeroSection.tsx`
- Photo: replace `public/myphoto.jpg`
- CV: replace `public/DilberAmrahovaCV.pdf`, keeping the same file name
- Link preview image: `public/og-image.png` (1200x630). Update the URLs in `index.html` if the site address changes.

## Theming

Colours are Tailwind utilities plus a few shared classes in `src/index.css` (`.card`, `.glass`, `.chip`, `.btn-primary`, `.gradient-text`). The light theme is a block of overrides under `html[data-theme="light"]` at the bottom of `src/index.css`. When you add a new colour class that should look different in light mode, add a matching override there.

## Contact form

`src/components/ContactForm.tsx` sends messages with EmailJS using a service ID, template ID and public key. The public key is designed to be used in the browser. To use your own EmailJS account, replace those three values in `sendEmail`.

## Deployment

The site is deployed on Netlify.

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_redirects` sends every path to `index.html`, so the app can show its own 404 page.

After deploying a change to the preview image or Open Graph tags, refresh LinkedIn's cache with the [Post Inspector](https://www.linkedin.com/post-inspector/).
