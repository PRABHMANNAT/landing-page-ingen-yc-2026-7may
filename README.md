# iNGEN marketing site

This is a Next.js App Router project. Use Node.js 22.13+ or 24 and npm.

## Local preview

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3001
```

Open [Recruiters](http://localhost:3001/) and [Students](http://localhost:3001/students). The audience is part of the route. Pricing is for recruiters.

Stop the dev server before a production build. Both modes write to `.next`.

```sh
npm run typecheck
npm run build
npm start -- --hostname 127.0.0.1 --port 3001
```

With the site running, run `npm run check:links` in a second terminal. Set `SITE_URL` to override the default origin of `http://127.0.0.1:3001`.

## Configuration

Use `.env.local` for local settings and project environment variables for deployment. Rebuild after changing public settings. Keep secrets and signup data out of Git.

- In development without Resend or Redis, signups use a local SQLite file called `.waitlist.sqlite`. For a single production process with a persistent disk, set `WAITLIST_DB_PATH` to a writable file path.
- For Vercel or other serverless deployments, configure `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for shared waitlist positions and duplicate detection. Use a separate database for tests.
- For email notifications set `RESEND_API_KEY`, `WAITLIST_TO_EMAIL` and a verified `RESEND_FROM_EMAIL`. Email-only delivery cannot assign positions or detect duplicates. Without storage or delivery, the production API reports that signup is unavailable.
- The signup page accepts email only. Its animated #1578 confirmation is fixed for every successful response, including repeat signups. Only the backend assigns queue positions.
- For the Google option on the homepage forms, configure `NEXT_PUBLIC_GOOGLE_CLIENT_ID` and authorize the site's origins in Google Cloud.
- For booking set `NEXT_PUBLIC_CAL_LINK` to a full HTTPS Cal.com or Calendly event URL. The default is a two-minute silent tour, text alternative and email link.
- Keep `SHOW_UNVERIFIED=false`. Confirm permissions and product support before filling the placeholders in the [rebuild report](docs/rebuild-report.md).

## Release

Use the repository root and Next.js preset for Vercel. Review legal copy, storage and email destinations before collecting real data. Test the configured calendar, signup and notification providers on a preview deployment.

See the [original route audit](docs/site-audit.md) and [rebuild report](docs/rebuild-report.md) for coverage, design decisions and remaining work.
