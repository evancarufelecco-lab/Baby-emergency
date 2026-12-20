# CareNest

A static, mobile-first informational site for baby emergency preparation and rapid first-aid reference. Built with Vite, React, and TypeScript for Firebase Hosting.

CareNest is a quick-reference resource. It is not a substitute for emergency services (call 911) or certified infant CPR and first-aid training.

## Local development

```bash
npm ci
npm run dev
```

## Production build

```bash
npm ci
npm run build
```

The static site is written to `dist/`. Preview it locally with `npm run preview`.

## Firebase Hosting

This repo deploys to the Firebase project `baby-emergency`.

`firebase.json` is configured for a single-page app:

- Hosting public directory: `dist`
- All routes rewrite to `/index.html`

GitHub Actions deploys automatically:

- Pushes to `main` deploy to the live Hosting channel
- Pull requests deploy a preview channel

### One-time GitHub Actions secret

Add the repository secret `FIREBASE_SERVICE_ACCOUNT_BABY_EMERGENCY` before the workflows can deploy:

1. In [Firebase Console](https://console.firebase.google.com/) for project `baby-emergency`, open **Project settings → Service accounts**, generate a new private key, and paste the JSON as the GitHub Actions secret `FIREBASE_SERVICE_ACCOUNT_BABY_EMERGENCY`.
2. Or run `firebase init hosting:github` and follow the prompts to create the service account and secret.

Do not commit Firebase tokens or project secrets.

## Site structure

- **Prep** (`/` and `/prep`): prevention and first-aid guides, with a flagship choking walkthrough. Each category has Guide, Practice, and Quiz tabs.
- **Emergency** (`/emergency`): a short “I need help now” triage screen that links into immediate action steps
