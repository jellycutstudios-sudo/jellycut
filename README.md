# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Local setup

Two processes are needed:

```
npm run dev      # Vite on :5174 (5173 may be taken by another project)
npm run dev:api  # API on :3001, proxied at /api/*
```

Environment lives in `.env.local` (gitignored). Required for the studio to work:

| Key | Purpose |
| :-- | :-- |
| `GROQ_API_KEY` | On-site AI chat (falls back to the Plan B agent without it) |
| `GMAIL_USER` / `GMAIL_APP_PASSWORD` | Fallback email transport for leads and outreach |
| `ADMIN_SECRET_KEY` | **Required.** Admin key for every `/api/outreach/*` request and the outreach console. No default; requests are refused when unset |
| `RESEND_API_KEY` | Optional. When set, outreach sends over Resend instead of Gmail SMTP |
| `OUTREACH_FROM_EMAIL` / `OUTREACH_POSTAL_ADDRESS` | Optional. Sender and postal address used in outreach footers |
| `ADMIN_EMAIL` / `REPLY_TO_EMAIL` | Lead notification inbox and reply-to |

The outreach console lives at `/admin/outreach` and asks for `ADMIN_SECRET_KEY` once per session (it is kept in `sessionStorage`, never in the bundle). Its data files (`data/outreach-store.json`, `outreach-log.json`) are gitignored because they contain prospect PII.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
