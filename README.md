# Rsbuild project

## Setup

Install the dependencies:

```bash
pnpm install
```

## Get started

Start the dev server:

```bash
pnpm dev
```

Build the app for production:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

## Updating dependencies

Dependabot opens one grouped pull request a week for minor and patch updates, and separate ones for major versions. To check for known vulnerabilities locally:

```bash
pnpm audit
```

The Node.js version is set in `.nvmrc` and the pnpm version in `packageManager` in `package.json`. The GitHub workflows read both from there.

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). This needs **Settings > Pages > Source** set to **GitHub Actions**.
