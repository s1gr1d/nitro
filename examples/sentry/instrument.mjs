import * as Sentry from "@sentry/nitro";

// This file is loaded via `node --import` before Nitro starts, so it runs before Nitro reads your `.env`.
// `process.loadEnvFile` needs Node 20.12+ — on older versions set the environment variables directly instead.
try {
  process.loadEnvFile?.(".env");
} catch {
  // No .env file — fall back to the real environment.
}

Sentry.init({
  // Add your DSN to start sending data
  dsn: process.env.SENTRY_DSN,

  // Capture 100% of transactions for tracing. Turn this down in production.
  tracesSampleRate: 1,

  // Send Sentry.logger.* entries to the Logs product.
  enableLogs: true,

  environment: process.env.NODE_ENV || "development",
});
