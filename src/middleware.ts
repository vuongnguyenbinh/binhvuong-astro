import { defineMiddleware } from "astro:middleware";

// Middleware to handle reverse proxy HTTPS detection
export const onRequest = defineMiddleware(async (context, next) => {
  const forwardedProto = context.request.headers.get("x-forwarded-proto");

  // If behind a proxy with HTTPS, rewrite the URL protocol
  if (forwardedProto === "https" && context.url.protocol === "http:") {
    const newUrl = new URL(context.url);
    newUrl.protocol = "https:";

    // Create a new request with the correct URL
    const newRequest = new Request(newUrl.toString(), {
      method: context.request.method,
      headers: context.request.headers,
      body: context.request.body,
    });

    // Update the context with the new URL
    Object.defineProperty(context, "url", {
      value: newUrl,
      writable: false,
    });
  }

  return next();
});
