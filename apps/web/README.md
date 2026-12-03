# Re:Gap web app

The Next.js application for Re:Gap. See the [repository README](../../README.md) for features, the capstone demo flow and deployment to your own domain.

```bash
pnpm install --frozen-lockfile   # from the repository root
pnpm --filter web dev            # http://localhost:3000
```

Configuration lives in `.env.example` (`OPENALEX_API_KEY`, `NEXT_PUBLIC_SITE_URL`); both are optional.
