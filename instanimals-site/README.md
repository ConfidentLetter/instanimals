# Instanimals Adoption Hub

A responsive pet adoption and fostering site. The pet directory uses text-first profiles with personality tags, match notes, search, species and size filters, sorting, and account-saved favorites. The Worker serves the English site, pet records, foster applications, account flows, and the animal food guide.

## Project layout

- `worker/index.js` — Cloudflare Worker entry point and embedded site assets.
- `assets/` — editable HTML, JavaScript, CSS, and image assets.
- `drizzle/0000_schema.sql` — D1 tables, including email verification codes.
- `scripts/build.sh` — creates the deployment artifact in `dist/`.
- `.openai/hosting.json` — Sites project and D1 binding configuration.

## Build and validate

```sh
bash scripts/build.sh
node scripts/validate-artifact.mjs
```

When editing the HTML, CSS, or browser JavaScript, sync the updated `assets/` files into the Worker's `assets` object in `worker/index.js` before building. The deployed Worker is self-contained.

## Email verification

Registration uses Resend's email API. Set `RESEND_API_KEY` as a production secret and `EMAIL_FROM` to a sender address verified with Resend in the Sites environment before sending verification codes. Never put the API key in this repository or browser code.
