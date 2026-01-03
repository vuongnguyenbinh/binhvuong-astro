import { defineMiddleware } from "astro:middleware";

// Simple pass-through middleware
export const onRequest = defineMiddleware(async (_context, next) => {
  return next();
});
