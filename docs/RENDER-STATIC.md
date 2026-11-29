# Deploying on the Render Static Site

The site is a Next.js **static export**. `npm run build` writes plain files to `dist/`, which the
existing Render Static Site (ignitai-future-forge, ignivance.in) publishes. No Node server runs.

Render settings (already in place):

| Setting | Value |
|---|---|
| Build command | `npm install && npm run build` |
| Publish directory | `dist` |

## Contact forms

Without a server, briefs open WhatsApp with the message already written (the visitor presses send).
To receive briefs directly instead, create a form endpoint (for example Formspree or Web3Forms),
then add this environment variable to the Render service and redeploy:

```
NEXT_PUBLIC_CONTACT_ENDPOINT=https://your-form-endpoint
```

The forms then POST the brief there as JSON.

## Redirects (Render → Redirects/Rewrites)

Old addresses that should still work. Add each as a **Redirect** (301):

| Source | Destination |
|---|---|
| `/work` | `/projects/` |
| `/work/*` | `/projects/` |
| `/work-page` | `/projects/` |
| `/services/digital-marketing-growth` | `/services/digital-marketing/` |
| `/services/automation-and-ai` | `/services/business-automation/` |
| `/services/ui-ux-brand-design` | `/services/web-development/` |
| `/services/support-and-maintenance` | `/services/web-development/` |
| `/privacy-policy` | `/privacy/` |
| `/terms-and-conditions` | `/terms/` |
| `/cookie-policy` | `/cookies/` |
| `/about-ignivance` | `/about/` |
| `/team` | `/about/` |
| `/pricing` | `/services/` |
| `/insights` | `/blog/` |
| `/jobs` | `/careers/` |

## Security headers (Render → Headers)

Path `/*`:

| Header | Value |
|---|---|
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(self)` |
