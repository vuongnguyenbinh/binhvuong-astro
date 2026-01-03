# Keystatic CMS Integration with Astro 5: Research Report

**Date:** 2026-01-03
**Focus:** Local mode setup, custom port configuration, subdomain routing
**Status:** Ready for implementation

---

## 1. Keystatic + Astro Integration Pattern

### Installation

```bash
npx astro add react markdoc
npm install @keystatic/core @keystatic/astro
```

### astro.config.mjs Setup

Add integrations in this order: React → Markdoc → Keystatic

```javascript
import keystatic from "@keystatic/astro";
export default defineConfig({
  integrations: [react(), markdoc(), keystatic()],
  server: { port: 3004 }, // Custom port for dev
});
```

### Admin UI Access

Default: `http://127.0.0.1:4321/keystatic`
With custom port: `http://127.0.0.1:3004/keystatic`

---

## 2. Schema Configuration with Existing Content Collections

### Current Collections (from src/content/config.ts)

- **posts**: blog with 6 categories, featured image, SEO fields
- **courses**: curriculum modules, instructor, testimonials, FAQ
- **tools**: Chrome extensions, CRM, SEO tools with pricing
- **case-studies**: healthcare/education/SME/real-estate projects
- **hubs**: content guides with chapters, lead magnets

### Keystatic Config Mapping Strategy

Create `keystatic.config.ts` at root:

```typescript
import { config, fields, collection } from "@keystatic/core";

export default config({
  storage: { kind: "local" },
  collections: {
    posts: collection({
      label: "Blog Posts",
      slugField: "title",
      path: "src/content/posts/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        excerpt: fields.text({ label: "Excerpt" }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "AI Automation", value: "ai-automation" },
            { label: "Marketing", value: "marketing" },
            // ... others
          ],
        }),
        featuredImage: fields.image({
          label: "Featured Image",
          directory: "src/assets/blog",
        }),
        publishDate: fields.date({ label: "Publish Date" }),
        tags: fields.array(fields.text({ label: "Tag" }), { label: "Tags" }),
        seo: fields.object({
          metaTitle: fields.text({ label: "Meta Title" }),
          metaDescription: fields.text({ label: "Meta Description" }),
          ogImage: fields.image({ label: "OG Image" }),
        }),
        content: fields.markdoc({ label: "Content" }),
      },
    }),
    // Similar mappings for courses, tools, case-studies, hubs
  },
});
```

**Critical:** Keystatic schema and Astro content.config.ts must stay synchronized. Update both when adding fields.

---

## 3. Local Mode Setup Best Practices

### Enable/Disable for Dev vs Production

```javascript
// astro.config.mjs
export default defineConfig({
  integrations: [
    react(),
    markdoc(),
    ...(process.env.SKIP_KEYSTATIC ? [] : [keystatic()]),
  ],
  output: process.env.NODE_ENV === "development" ? "hybrid" : "static",
});
```

### Content Display Options

- Use **Astro Content Collections** (recommended): `getCollection('posts')`, `getEntry('posts', 'slug')`
- OR **Keystatic Reader API** for complex dynamic structures
- Keystatic stores `.mdoc` files with frontmatter in collection paths

### File Organization

```
src/content/
├── posts/
├── courses/
├── tools/
├── case-studies/
└── hubs/
```

Keystatic creates content directories automatically when editing via UI.

---

## 4. Custom Port Configuration (Port 3004)

### Dev Server Port

```javascript
// astro.config.mjs
export default defineConfig({
  server: {
    port: 3004,
    host: true, // Listen on all interfaces
  },
});
```

### Environment Variable Alternative

```javascript
server: {
  port: parseInt(process.env.PORT) || 3004;
}
```

### Run Command

```bash
astro dev  # Uses configured port 3004
PORT=3004 astro dev  # Override via env
```

**Note:** Keystatic path remains `/keystatic` route, not separate port.

---

## 5. Subdomain Access: cms.binhvuong.ai.vn (Reverse Proxy)

### NGINX Configuration

```nginx
# /etc/nginx/sites-available/cms.binhvuong.ai.vn
server {
    listen 80;
    server_name cms.binhvuong.ai.vn;

    location / {
        proxy_pass http://localhost:3004;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Enable & Restart

```bash
sudo ln -s /etc/nginx/sites-available/cms.binhvuong.ai.vn /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### SSL with Certbot

```bash
sudo certbot --nginx -d cms.binhvuong.ai.vn
```

Certbot auto-configures HTTP→HTTPS redirect.

### DNS Setup

Add A record: `cms.binhvuong.ai.vn → your-server-ip`

---

## 6. Local Development Workflow

### Startup

```bash
npm install @keystatic/core @keystatic/astro
npm run dev  # Runs on :3004
# Open http://localhost:3004/keystatic
```

### Creating Content

1. Via UI: Click "New Post" in Keystatic Admin
2. Via filesystem: Add `.mdoc` file directly to collection path
3. Changes sync automatically with Astro Content Collections

### Content Rendering

```astro
---
import { getCollection } from 'astro:content'
const posts = await getCollection('posts')
---
```

---

## Implementation Checklist

- [ ] Install React, Markdoc, Keystatic packages
- [ ] Update astro.config.mjs with integrations + port config
- [ ] Create keystatic.config.ts with full schema mapping
- [ ] Verify schema parity with src/content/config.ts
- [ ] Test local dev: `astro dev` on port 3004
- [ ] Create NGINX reverse proxy config for cms.binhvuong.ai.vn
- [ ] Set DNS A record for subdomain
- [ ] Verify HTTPS with Certbot
- [ ] Document content edit workflow for team

---

## Sources

- [Keystatic & Astro | Docs](https://docs.astro.build/en/guides/cms/keystatic/)
- [Adding Keystatic to an Astro project - Docs | Keystatic](https://keystatic.com/docs/installation-astro)
- [Keystatic Configuration Guide](https://keystatic.com/docs/configuration)
- [Astro Configuration Reference](https://docs.astro.build/en/reference/configuration-reference/)
- [NGINX Reverse Proxy Documentation](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy)
- [Keystatic Markdoc Field](https://keystatic.com/docs/fields/markdoc)
