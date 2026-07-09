import { defineHandler } from "nitro";

export default defineHandler(() => ({
  message: "Sentry x Nitro — because $#!% happens, and now you'll know when it does.",
  routes: {
    "GET /api/kaboom": "Unhandled error -> Issues",
    "GET /api/butterfingers": "Handled error -> captureException",
    "GET /api/scenic-route": "Nested spans -> Tracing",
    "GET /api/dear-diary": "Structured logs -> Logs",
    "GET /api/nothing-to-see-here": "4xx HTTPError -> ignored on purpose",
  },
}));
