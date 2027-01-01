# kids-budget

A budgeting web app built with React, TypeScript, Redux Toolkit and Firebase.

**Live app:** https://polina-prokofieva.github.io/kids-budget/

> **Status: work in progress.** Sign-up, onboarding, profile and income categories work. Recording income and expenses is not implemented yet.

## Features

- **Email sign-up and sign-in** with Firebase Authentication. The app renders public or private routes depending on the auth state.
- **Guest access** on the staging version: a "Try demo" button opens the app without registration. Each guest gets a separate anonymous account.
- **Multi-step onboarding**: currency (20 currencies), current total amount and regular monthly income. Built as one React Hook Form split into steps, with validation per step. Users who haven't finished onboarding are always redirected to it.
- **Profile page** with the user's currency, starting balance and monthly income.
- **Settings → income categories**: add, list, edit and delete categories, stored per user in Firestore.
- **Own UI kit**: `Button`, `IconButton`, `MoneyField`, form wrappers and error messages.

## Tech stack

| Area | Tools |
| ---- | ----- |
| UI | React 19, TypeScript, React Router, LESS + CSS Modules, lucide-react |
| State and data | Redux Toolkit, RTK Query |
| Forms | React Hook Form |
| Backend | Firebase Authentication, Cloud Firestore |
| Tooling | Vite, ESLint (typescript-eslint, react-hooks, simple-import-sort), Prettier |

## Architecture notes

- **RTK Query on top of Firestore.** The app talks to Firestore through the Firebase SDK instead of plain HTTP requests, so the API slice uses `fakeBaseQuery` and every endpoint implements `queryFn` with SDK calls. Components get the usual RTK Query hooks (`useGetUserDocQuery`, mutations, loading and error states, caching and tag invalidation) while the data layer stays in one place.
- **Endpoints are injected per feature** (`baseApi.injectEndpoints`), so the user API and the income-category API live next to the code that uses them.
- **Cache updates after mutations.** After onboarding is saved, the user document in the cache is updated with `upsertQueryData` instead of being fetched again.
- **One error shape.** `toApiError` turns Firebase errors into `{ message, code }` with readable messages, so components can show `error.message` directly.
- **Firestore timestamps are converted to ISO strings** before they reach the store, so Redux state stays serializable.
- **Path aliases** (`@ui`, `@store`, `@pages`, `@inside`, `@outside` and others) keep imports short.

## Project structure

```
src/
├── _components/   shared app components (Loader)
├── _ui/           UI kit: buttons, form fields, form errors
├── _consts/  _types/  _utils/
├── firebase/      Firebase app, Auth and Firestore
├── pages/
│   ├── outside/   sign-in, sign-up (not signed in)
│   └── inside/    onboarding, profile, settings (signed in)
├── router/        public and private routes
└── store/         Redux store and RTK Query API slices
```

## Getting started

Requirements: Node.js 24.12+.

```sh
npm install
npm run dev
```

The app connects to the Firebase project configured in `src/firebase/firebase.ts`. To use your own project, replace the config there with the one from your Firebase console and enable Email/Password sign-in and Cloud Firestore.

| Script | What it does |
| ------ | ------------ |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

### Environment variables

| Variable | What it does |
| -------- | ------------ |
| `VITE_SHOW_DEMO_NOTICE` | Set to `true` to show a "Demo version" bar at the top of every page. Off by default; only the GitHub Pages workflow sets it |
| `VITE_ENABLE_DEMO_SIGN_IN` | Set to `true` to show a "Try demo" button on the sign-in page. It signs the visitor in as a guest, without registration. Off by default; only the GitHub Pages workflow sets it. Needs the Anonymous provider enabled in Firebase Authentication |

## Deployment

Every push to `main` is linted, built and published to GitHub Pages by `.github/workflows/deploy.yml`. If lint or the build fails, the published version stays as it is.

GitHub Pages hosts a staging version, so the workflow builds it with `VITE_SHOW_DEMO_NOTICE=true` and `VITE_ENABLE_DEMO_SIGN_IN=true`.

GitHub Pages serves the app from `/kids-budget/`, so this path is set as `base` in `vite.config.ts`. The workflow also publishes `index.html` as `404.html`, so that routes like `/settings` open after a page reload.
