import { defineMiddleware } from "nitro";
import * as Sentry from "@sentry/nitro";

// Breadcrumbs are the trail of what happened right before an error. This
// middleware drops one on every request; when an error is captured, Sentry
// shows the trail so you can retrace your steps.
export default defineMiddleware((event) => {
  Sentry.addBreadcrumb({
    category: "request",
    message: `${event.req.method} ${event.url.pathname}`,
    level: "info",
  });
});
