import { defineHandler } from "nitro";
import * as Sentry from "@sentry/nitro";

// Structured logs (enabled via `enableLogs`).
// Searchable and automatically correlated with the trace and any errors from the same request.
export default defineHandler(() => {
  const { logger } = Sentry;

  logger.info("Someone stopped by the demo", { route: "/api/dear-diary" });
  logger.warn("That felt a little slow", {
    operation: "data_fetch",
    durationMs: 3500,
  });
  logger.error("Validation failed", { field: "email", reason: "missing @" });

  return { message: "Three log entries sent — go read them on the Logs page." };
});
