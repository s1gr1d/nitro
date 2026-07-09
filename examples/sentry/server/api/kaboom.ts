import { defineHandler } from "nitro";

// The classic "does it work?" test. This unhandled error bubbles up to
// Nitro's built-in Sentry error hook and lands in your Issues feed —
// with the stack trace, request details, and the user, tags, and
// breadcrumbs attached by the middleware.
export default defineHandler(() => {
  throw new Error("Kaboom! Your first Sentry error from Nitro.");
});
