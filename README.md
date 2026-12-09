# Lab 2: Basic CI workflow with GitHub Actions

A small Node.js grade calculator with unit tests. Every commit pushed to GitHub starts the CI workflow in `.github/workflows/ci.yml`.

## What the workflow does

1. Checks out the code
2. Sets up Node.js (runs on Node 20 and 22)
3. Lint: syntax check of the source files
4. Runs the unit tests (`npm test`)
5. Builds `dist/report.json` (`npm run build`)
6. Uploads the build output as an artifact

## Run locally

```
npm run lint
npm test
npm run build
```
