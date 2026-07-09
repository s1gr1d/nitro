import { defineHandler, HTTPError } from "nitro";

// Sentry skips 3xx and 4xx HTTPErrors on purpose — a "404 Not Found" is
// expected traffic, not a bug worth paging you about. This route throws a
// 404, so it will NOT show up in your Issues.
export default defineHandler(() => {
  throw new HTTPError({
    status: 404,
    message: "Nothing to see here. (Sentry agrees — this one won't be reported.)",
  });
});
