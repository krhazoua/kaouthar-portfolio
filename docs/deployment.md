# Deployment Guide

This repository is prepared for GitHub source control and a Netlify static deployment. The GitHub repository is private, and the local `user_github` remote uses an HTTPS URL without an embedded access token.

## Netlify deployment mode

The `netlify.toml` file configures the following safe static build:

| Setting | Value |
|---|---|
| Build command | `pnpm run build:netlify` |
| Publish directory | `dist/public` |
| Node.js | 22 |
| pnpm | 10.4.1 |

The Netlify build publishes the Vite frontend and the dedicated contact Function from `netlify/functions/contact.ts`. The current Manus full-stack runtime still contains Express/tRPC, OAuth and database helpers; those capabilities are built by `pnpm run build` and started with `pnpm start` for Manus hosting. The Netlify deployment intentionally exposes only the contact Function in addition to the static frontend.

## Secrets

Never commit `.env` files, API keys, access tokens or private certificates. Configure secrets in the hosting provider’s encrypted environment-variable settings instead of a repository file [2]. The following values are server-only or runtime configuration:

| Variable | Required for static frontend | Required for full-stack / contact delivery | Scope |
|---|---:|---:|---|
| `RESEND_API_KEY` | No | Yes, when sending is enabled | Server or Function only |
| `RESEND_FROM_EMAIL` | No | Yes, for a verified sender or an authorized Resend test sender | Function or server only |
| `JWT_SECRET` | No | Yes for Manus authentication | Server only |
| `DATABASE_URL` | No | Yes for database features | Server only |
| `OAUTH_SERVER_URL` | No | Yes for Manus OAuth | Server only |
| `VITE_APP_TITLE` | Optional | Optional | Build-time public value |
| `VITE_ANALYTICS_ENDPOINT` | Optional | Optional | Build-time public value |
| `VITE_ANALYTICS_WEBSITE_ID` | Optional | Optional | Build-time public value |

A `VITE_` prefix means that a value can be included in browser code. Do not place `RESEND_API_KEY`, `JWT_SECRET`, `DATABASE_URL` or other server secrets behind a `VITE_` prefix.

For a domainless Resend test, set `RESEND_FROM_EMAIL=onboarding@resend.dev` in Netlify only when the fixed recipient is the e-mail address associated with the Resend account. For production delivery, verify a real domain in Resend and replace it with a sender such as `Kaouthar Rhazouane <contact@your-real-domain.com>` in Netlify’s encrypted environment settings; do not replace this with an invented domain.

## Local checks

Run the following commands before pushing changes:

```bash
pnpm install --frozen-lockfile
pnpm run check
pnpm test
pnpm run build
pnpm run build:netlify
```

The GitHub Actions workflow repeats these checks on pushes and pull requests to `main`. Netlify should be connected to the repository with automatic deploys enabled only after reviewing the build log and the environment-variable scopes.

## References

[1]: https://docs.netlify.com/build/frameworks/framework-setup-guides/express/ "Express on Netlify"
[2]: https://docs.netlify.com/build/environment-variables/overview/ "Netlify environment variables overview"
[3]: https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/ "Vite on Netlify"
