import { defineMiddleware } from "nitro";
import * as Sentry from "@sentry/nitro";

// The bouncer checks everyone at the door. Context set here is attached to
// every error, trace, and log for this request.
export default defineMiddleware((event) => {
  const requestId = event.req.headers.get("x-request-id") ?? crypto.randomUUID();

  Sentry.setUser({ id: requestId, username: "curious-developer" });
  Sentry.setTag("nitro.route", event.url.pathname);
});
