Wire [Sentry](https://sentry.io) into a Nitro server to capture errors, traces, and logs. Each route triggers a different Sentry feature so you can see exactly what shows up in your dashboard — and two middlewares tag every event with who made the request and what happened right before.

> [!NOTE]
> The `@sentry/nitro` SDK is currently in beta.

## Setup

Install the SDK:

```bash
npm install @sentry/nitro
```

Initialize Sentry in `instrument.mjs` at the project root and add your DSN:

```js [instrument.mjs]
import * as Sentry from "@sentry/nitro";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: 1,
  enableLogs: true,
});
```

Wrap your Nitro config with `withSentryConfig` so the Sentry module is registered at build time (this also enables the tracing channels Sentry needs):

```ts [nitro.config.ts]
import { defineConfig } from "nitro";
import { withSentryConfig } from "@sentry/nitro";

export default withSentryConfig(defineConfig({ serverDir: "./server" }), {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
});
```

Finally, load the instrumentation file with Node's `--import` flag before Nitro starts:

```json [package.json]
{
  "scripts": {
    "dev": "NODE_OPTIONS='--import ./instrument.mjs' nitro dev",
    "preview": "NODE_OPTIONS='--import ./instrument.mjs' nitro preview",
    "start": "NODE_OPTIONS='--import ./instrument.mjs' node .output/server/index.mjs"
  }
}
```

## Try it

```sh
cp .env.example .env   # add your Sentry DSN
npm run dev
# then, in another terminal:
curl http://localhost:3000/api/kaboom
```

Or open [localhost:3000](http://localhost:3000) and click through the routes.

## What each route shows

| Route                          | Sentry feature                                              |
| ------------------------------ | ---------------------------------------------------------- |
| `GET /api/kaboom`              | An unhandled error, auto-captured as an **Issue**.         |
| `GET /api/butterfingers`       | A handled error reported with `Sentry.captureException`.   |
| `GET /api/scenic-route`        | Manual nested spans via `Sentry.startSpan` (**Tracing**).  |
| `GET /api/dear-diary`          | Structured **Logs** with `Sentry.logger`.                  |
| `GET /api/nothing-to-see-here` | A 4xx `HTTPError` — deliberately **not** reported.         |

## Enriching every event with middleware

Middleware runs on every request, which makes it the perfect place to attach context that rides along on all errors, traces, and logs:

- `server/middleware/bouncer.ts` — stamps each request with a user and tag (`Sentry.setUser`, `Sentry.setTag`).
- `server/middleware/paper-trail.ts` — drops a breadcrumb (`Sentry.addBreadcrumb`) so you can retrace the steps that led to an error.

Visit a few routes and then trigger `/api/kaboom`: the resulting Issue carries the breadcrumb trail and the user that the middleware attached.

## Learn more

- [Sentry for Nitro](https://docs.sentry.io/platforms/javascript/guides/nitro/)
