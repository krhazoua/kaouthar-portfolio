# Kaouthar Rhazouane — Engineering Portfolio

Premium engineering portfolio for Kaouthar Rhazouane, focused on smart energy, industrial automation, IIoT and digital transformation.

## Development

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

## Validation

```bash
pnpm run check
pnpm test
pnpm run build
pnpm run build:netlify
```

`pnpm run build` creates the full-stack production bundle used by the Manus runtime. `pnpm run build:netlify` creates the static Vite frontend in `dist/public` for the Netlify configuration included in `netlify.toml`.

## Deployment

The repository is prepared for GitHub and Netlify source-based deployment. See [`docs/deployment.md`](docs/deployment.md) for the exact Netlify settings, environment-variable scopes, and the distinction between the static Netlify frontend and the current Manus full-stack runtime.

**No secrets belong in this repository.** Configure `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, OAuth, database and other server values only in encrypted hosting settings. Do not create or commit `.env` files. Until a real Resend sender is verified, keep `RESEND_FROM_EMAIL` unset; the contact route intentionally does not send email in that state.

## CI

GitHub Actions runs typechecking, Vitest, the full-stack build and the Netlify static build for pushes and pull requests targeting `main`.

## License

All portfolio content and imagery remain the property of Kaouthar Rhazouane unless otherwise noted.
