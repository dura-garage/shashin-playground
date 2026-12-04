# WonderWorld 🌎
A playful, responsive learning web app for children ages 4–9. Explore six subject worlds: Maths, Science, Physics, Nepali, English and Biology.

## Features
- Six subject worlds with bite-sized multiple-choice activities
- Immediate feedback and hints for every question
- Stars, completion progress and an explorer profile
- Progress and preferred name saved locally in the browser
- Responsive layout for desktop, tablet and mobile
- English/Nepali language-toggle foundation
- GitHub Pages deployment workflow

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy
The GitHub Actions workflow in `.github/workflows/deploy.yml` builds the Vite app and deploys `dist` to GitHub Pages whenever code is pushed to `main`.

In repository Settings → Pages, choose **GitHub Actions** as the build and deployment source.

The Vite base path is configured for this repository: `/shashin-playground/`.

## Notes
This first playable release uses local browser storage and static question data. It does not collect children's personal information or require accounts. The language toggle is a UI foundation; full translation of every interface string is a future enhancement.