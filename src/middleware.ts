import { defineMiddleware } from "astro:middleware";

// Middleware to handle reverse proxy HTTPS detection and fix OAuth redirects
export const onRequest = defineMiddleware(async (context, next) => {
  const host = context.request.headers.get("host") || context.url.host;
  const isCmsDomain = host.includes("cms.binhvuong.ai.vn");

  // Fix URL protocol for CMS domain (used by Keystatic to construct OAuth URLs)
  if (isCmsDomain && context.url.protocol === "http:") {
    const httpsUrl = new URL(context.url.href);
    httpsUrl.protocol = "https:";

    // Create a new context object with the fixed URL
    Object.defineProperty(context, "url", {
      value: httpsUrl,
      writable: false,
      configurable: true,
    });
  }

  // Get the response from the next handler
  const response = await next();

  // Also fix OAuth redirect URLs in response headers (backup fix)
  if (isCmsDomain && response.status >= 300 && response.status < 400) {
    const location = response.headers.get("location");
    if (location && location.includes("github.com/login/oauth")) {
      // Fix http:// to https:// in redirect_uri parameter
      const fixedLocation = location.replace(
        /redirect_uri=http%3A%2F%2F/g,
        "redirect_uri=https%3A%2F%2F",
      );

      if (fixedLocation !== location) {
        // Create new response with fixed location
        const newHeaders = new Headers(response.headers);
        newHeaders.set("location", fixedLocation);
        return new Response(response.body, {
          status: response.status,
          statusText: response.statusText,
          headers: newHeaders,
        });
      }
    }
  }

  return response;
});
