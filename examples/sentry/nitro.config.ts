import { defineConfig } from "nitro";
import { withSentryConfig } from "@sentry/nitro";

// `withSentryConfig` registers the Sentry Nitro module and enables the
// tracing channels Sentry uses to instrument every request.
export default withSentryConfig(
  defineConfig({
    serverDir: "./server",
  }),
  {
    // Only used to upload source maps during a production build so your
    // stack traces point at the original code. Safe to leave unset in dev.
    org: process.env.SENTRY_ORG,
    project: process.env.SENTRY_PROJECT,
    authToken: process.env.SENTRY_AUTH_TOKEN,
  }
);
