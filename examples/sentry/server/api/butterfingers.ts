import { defineHandler } from "nitro";
import * as Sentry from "@sentry/nitro";

// Not every error should crash the request. Here we catch it ourselves,
// hand it to Sentry with captureException, and still return a friendly
// response. The returned event ID matches the one you'll find in Sentry.
export default defineHandler(() => {
  try {
    JSON.parse("{ oops, not json }");
    return { ok: true };
  } catch (error) {
    const eventId = Sentry.captureException(error);
    return {
      handled: true,
      message: "Butterfingers. We fumbled that one, but Sentry caught it.",
      eventId,
    };
  }
});
