import { defineMiddleware } from "astro:middleware";

// Middleware to handle reverse proxy HTTPS detection
export const onRequest = defineMiddleware(async (context, next) => {
  const host = context.request.headers.get("host") || context.url.host;

  // Force HTTPS for CMS domain (behind Cloudflare Tunnel)
  if (
    host.includes("cms.binhvuong.ai.vn") &&
    context.url.protocol === "http:"
  ) {
    const newUrl = new URL(context.url);
    newUrl.protocol = "https:";

    // Update the context with the new URL
    Object.defineProperty(context, "url", {
      value: newUrl,
      writable: false,
    });
  }

  return next();
});
