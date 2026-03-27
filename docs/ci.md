# CI Verification

This project uses GitHub Actions to verify code before production shipping.

## When CI Runs

The workflow runs on:

- Pushes to `main`
- Pull requests targeting `main`

## What CI Checks

The workflow executes these commands in order:

1. `pnpm run lint`
2. `pnpm run fmt:check`
3. `pnpm run build`

If any command fails, the workflow fails and the change should not be merged to `main`.

## Run Checks Locally

Before opening a pull request, run:

```bash
pnpm install --frozen-lockfile
pnpm run lint
pnpm run fmt:check
pnpm run build
```

## Workflow File

The CI workflow is defined at `.github/workflows/ci.yml`.
