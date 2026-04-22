# Haritha Neela Portfolio

This project is a React Router portfolio website styled with a Brittany Chiang-inspired layout and tailored to the Assignment 4 brief.

## Included from the assignment

- Home page with:
  - About Me
  - Research Interests
  - Personal Details
  - Profile Picture
- Projects page with linked repositories/live project
- Routing with `NavLink`
- Personal details section with name, phone, both emails, skills, and more than 2 projects
- CSS styling for a polished responsive portfolio
- GitHub Pages deployment setup

## Tech Stack

- React
- React Router
- Vite
- gh-pages

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `portfolio`.
2. Push this project to the `main` branch.
3. Install dependencies:

```bash
npm install
```

4. Deploy:

```bash
npm run deploy
```

5. In GitHub repository settings, open `Pages` and ensure deployment is using the `gh-pages` branch.

## Notes

- The app uses `HashRouter`, which is the correct choice for GitHub Pages routing.
- `homepage` and Vite `base` are set for `https://swift13dev.github.io/portfolio`.
- Update contact details or the profile image anytime in [src/data/profile.js](C:\Users\haritha\Documents\Codex\2026-04-22-hello-can-u-help-me-with\src\data\profile.js) and [public/profile-portrait.svg](C:\Users\haritha\Documents\Codex\2026-04-22-hello-can-u-help-me-with\public\profile-portrait.svg).
