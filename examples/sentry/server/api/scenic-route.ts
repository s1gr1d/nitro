import { defineHandler } from "nitro";
import * as Sentry from "@sentry/nitro";

// Nitro already opens a span for every request. Wrap your own work in
// Sentry.startSpan to break that request into a waterfall and see exactly
// where the time goes.
export default defineHandler(async () => {
  return Sentry.startSpan({ op: "function", name: "brew-coffee" }, async () => {
    await Sentry.startSpan({ op: "task", name: "grind-the-beans" }, () => nap(120));

    await Sentry.startSpan(
      { op: "task", name: "steam-the-milk", attributes: { "milk.type": "oat" } },
      () => nap(200)
    );

    return {
      message: "Took the scenic route — open the trace to see every stop.",
    };
  });
});

function nap(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
