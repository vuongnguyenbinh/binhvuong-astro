# Keystatic Configuration Scout Report

**Generated:** 2026-01-03 | **Codebase:** binhvuongaiblog (Astro 5)

---

## Executive Summary

Located and documented complete content collections configuration for Keystatic integration. The project uses Astro Content Collections with 5 distinct content types (posts, courses, tools, case-studies, hubs) with detailed Zod schemas. All content files follow consistent YAML frontmatter patterns.

---

## 1. Content Collections Configuration

**File:** `/home/binhvuong/projects/binhvuongaiblog/src/content/config.ts`

Main configuration file defining all 5 content collection schemas using Astro's `defineCollection()` and Zod validation.

### Collections Registered:

- `posts` - Blog articles
- `courses` - Training courses
- `tools` - Software tools/extensions
- `case-studies` - Client case studies
- `hubs` - Content learning hubs/guides

---

## 2. Content Structure & Directory Layout

```
src/content/
├── config.ts (5 KB - master schema definition)
├── posts/ (6 categories)
│   ├── ai-automation/
│   ├── marketing/
│   ├── content/
│   ├── quan-ly-van-hanh/
│   ├── deepwork/
│   └── reviews-sach/
├── courses/ (2 files)
│   ├── ai-marketing-mastery.md
│   └── notion-for-business.md
├── tools/ (3 files)
│   ├── focus-to-notion.md
│   ├── minicrm-phong-kham.md
│   └── seo-checker.md
├── hubs/ (3 files)
│   ├── ai-marketing-co-ban.md
│   ├── content-marketing-hub.md
│   └── automation-playbook.md
└── case-studies/ (3 files)
    ├── phong-kham-da-khoa-abc.md
    ├── startup-edtech-xyz.md
    └── bat-dong-san-golden-land.md
```

**Total Content Files:** 17 markdown files across 5 collections

---

## 3. Schema Definitions by Collection

### 3.1 Posts Collection

```typescript
{
  title: string (required)
  excerpt: string (required)
  category: enum[6] (required)
    - "ai-automation"
    - "marketing"
    - "content"
    - "quan-ly-van-hanh"
    - "deepwork"
    - "reviews-sach"
  featuredImage: string (required) - URL to image
  publishDate: date (required)
  updatedDate: date (optional)
  author: string (default: "Bình Vương")
  readingTime: number (required) - minutes
  tags: string[] (required) - multiple tags
  relatedPosts: string[] (optional) - reference to other posts
  contentUpgrade: object (optional)
    - enabled: boolean
    - title: string
    - downloadUrl: string
  seo: object (required)
    - metaTitle: string
    - metaDescription: string
    - ogImage: string (optional)
}
```

**Sample File:** `src/content/posts/ai-automation/huong-dan-chatgpt-marketing.md`

- Read time: 15 min
- Tags: ["chatgpt", "ai-marketing", "prompt-engineering", "content-marketing"]

---

### 3.2 Courses Collection

```typescript
{
  title: string (required)
  description: string (required)
  price: number (required) - in currency units
  originalPrice: number (optional) - for discounts
  currency: string (default: "VND")
  featuredImage: string (required)
  previewVideo: string (optional) - YouTube URL
  curriculum: object[] (required)
    - moduleTitle: string
    - lessons: string[]
    - duration: string (e.g., "2 giờ")
  instructor: object (required)
    - name: string
    - avatar: string (URL)
    - bio: string
  testimonials: object[] (required)
    - name: string
    - avatar: string (optional, URL)
    - quote: string
    - rating: number (1-5)
  faq: object[] (required)
    - question: string
    - answer: string
  features: string[] (required) - bullet point features
  guarantee: string (optional) - e.g., money-back guarantee
  externalUrl: string (required) - checkout/enrollment URL
}
```

**Sample File:** `src/content/courses/ai-marketing-mastery.md`

- Price: 2,990,000 VND (originally 4,990,000)
- 6 modules, 22 total hours
- 3 testimonials included

---

### 3.3 Tools Collection

```typescript
{
  title: string (required)
  description: string (required)
  type: enum[4] (required)
    - "extensions"
    - "crm"
    - "seo"
    - "productivity"
  icon: string (required) - emoji or icon name
  featuredImage: string (required)
  screenshots: string[] (optional) - URLs
  features: string[] (required) - feature list
  pricing: object (required)
    - isFree: boolean
    - price: string (optional) - if paid
  demoUrl: string (optional)
  downloadUrl: string (optional)
  chromeStoreUrl: string (optional) - for extensions
  installs: string (optional) - e.g., "2k+"
  reviews: object[] (optional)
    - name: string
    - rating: number
    - comment: string
  relatedPosts: string[] (optional)
}
```

**Sample File:** `src/content/tools/focus-to-notion.md`

- Type: extensions
- Free with 2k+ installs
- Links to Chrome Web Store

---

### 3.4 Case Studies Collection

```typescript
{
  title: string (required)
  client: string (required) - company/organization name
  clientLogo: string (optional) - URL
  industry: enum[5] (required)
    - "healthcare"
    - "education"
    - "sme"
    - "real-estate"
    - "other"
  featuredImage: string (required)
  challenge: string (required) - problem description
  solution: string (required) - approach taken
  results: object[] (required)
    - metric: string (e.g., "Lượt đặt lịch")
    - before: string (baseline)
    - after: string (post-solution)
    - change: string (e.g., "+150%")
  testimonial: object (optional)
    - quote: string
    - name: string
    - title: string
    - avatar: string (optional, URL)
  timeline: string (required) - implementation duration
  services: string[] (required) - services provided
}
```

**Sample File:** `src/content/case-studies/phong-kham-da-khoa-abc.md`

- Industry: healthcare
- Timeline: 6 weeks
- 3 measurable results (150% booking increase, 68% no-show reduction, 90% processing time improvement)

---

### 3.5 Hubs Collection

```typescript
{
  title: string (required)
  description: string (required)
  icon: string (required) - emoji
  featuredImage: string (required)
  chapters: object[] (required)
    - title: string
    - slug: string
    - duration: string (e.g., "10 phút")
    - excerpt: string
  totalReadingTime: string (required) - e.g., "2 giờ"
  leadMagnet: object (optional)
    - title: string
    - description: string
    - downloadUrl: string
  relatedHubs: string[] (optional)
}
```

**Sample File:** `src/content/hubs/ai-marketing-co-ban.md`

- 6 chapters covering AI marketing fundamentals
- Total: 2 hours reading time
- Includes lead magnet (PDF checklist): `/downloads/ai-marketing-checklist.pdf`

---

## 4. Frontmatter Patterns Observed

### Common Patterns Across Collections:

1. **Image URLs:**
   - External CDN (Unsplash): `https://images.unsplash.com/photo-...?w=800&q=80`
   - Internal downloads: `/downloads/filename.pdf`
   - App assets: `/iconbinhvuong.png`

2. **Date Handling:**
   - Format: `YYYY-MM-DD` (e.g., `2025-12-28`)
   - Coerced to Date objects via Zod
   - Optional `updatedDate` for posts

3. **String Arrays:**
   - Tags: comma-separated list
   - Features/Services: hyphenated list items
   - Lessons: hyphenated list items

4. **Optional Fields:**
   - Most collections have optional nested objects or arrays
   - Enables flexible content without breaking schema validation

---

## 5. Astro Configuration

**File:** `/home/binhvuong/projects/binhvuongaiblog/astro.config.mjs`

- **Framework:** Astro 5 (SSG - Static Site Generation)
- **Output:** Static (pure HTML/CSS/JS)
- **Integrations:** Tailwind CSS, Alpine.js
- **Trailing Slashes:** Enabled (`trailingSlash: "always"`)
- **Asset Prefix:** `_assets`
- **Site URL:** `https://binhvuong.vn`

### Implications for Keystatic:

- Content Collections automatically available to Keystatic
- No additional configuration needed beyond config.ts
- All content pre-built at deployment time

---

## 6. Content Management Findings

### Current State:

- **No CMS installed yet** - Manual markdown file editing
- **Version controlled** - Content in Git repository
- **Type-safe schemas** - Zod validation ensures consistency
- **Multi-language ready** - Vietnamese content with English-friendly structure

### Keystatic Integration Opportunities:

1. **Visual Editor:** Can edit/preview frontmatter fields with form UI
2. **Markdown Editor:** Built-in support for content markdown body
3. **Asset Management:** Upload featured images, case study logos
4. **Team Collaboration:** Multiple users can edit content simultaneously
5. **Content Scheduling:** Draft/published status management

---

## 7. Keystatic Configuration Blueprint

To integrate Keystatic, create `keystatic.config.ts`:

```typescript
import { collection, config } from "@keystatic/core";

export default config({
  storage: {
    kind: "github",
    repo: "username/binhvuongaiblog",
  },
  collections: {
    posts: collection({
      label: "Blog Posts",
      path: "src/content/posts/*",
      schema: {
        title: { label: "Title", validation: { isRequired: true } },
        excerpt: { label: "Excerpt" },
        category: {
          label: "Category",
          options: [
            { label: "AI Automation", value: "ai-automation" },
            // ... other options
          ],
        },
        featuredImage: { label: "Featured Image" },
        publishDate: { label: "Publish Date" },
        // ... map remaining fields
      },
    }),
    // Repeat for courses, tools, case-studies, hubs
  },
});
```

---

## 8. File Reference Summary

| File Path                    | Type       | Lines   | Purpose                       |
| ---------------------------- | ---------- | ------- | ----------------------------- |
| `/src/content/config.ts`     | TypeScript | 186     | Master schema definition      |
| `/src/content/posts/**/`     | Markdown   | 6 files | Blog articles (6+ categories) |
| `/src/content/courses/`      | Markdown   | 2 files | Training courses              |
| `/src/content/tools/`        | Markdown   | 3 files | Tools/extensions              |
| `/src/content/case-studies/` | Markdown   | 3 files | Client case studies           |
| `/src/content/hubs/`         | Markdown   | 3 files | Learning guides/hubs          |

**Total Analyzed:** 17 content files + 1 config file

---

## 9. Data Patterns & Best Practices

### Naming Conventions:

- **Slugs/IDs:** Vietnamese words, kebab-case (e.g., `ai-automation-huong-dan-chatgpt`)
- **Collections:** Lowercase, pluralized (e.g., `posts`, `courses`)
- **Sub-categories:** Kebab-case for post categories

### Image Handling:

- Mostly external (Unsplash) for product images
- Local paths for internal assets (`/downloads/`, `/icons/`)
- Consistent width parameters for responsive images

### Localization:

- Content primarily in Vietnamese
- Schema supports any language (no language field required yet)
- Opportunity to add `language: enum["vi", "en"]` field

---

## 10. Unresolved Questions

1. **Post Slug Generation:** How are post slugs determined? Directory path or frontmatter field?
2. **Related Posts References:** Format for `relatedPosts` array - full slug or just slug segment?
3. **Lead Magnet Hosting:** Where should `/downloads/` PDFs be stored? Public folder?
4. **Multi-language Support:** Plans to add English versions of content?
5. **Draft Status:** Current approach to unpublished/draft content before deployment?
