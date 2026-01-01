# SITEMAP STRUCTURE

## Blog Bình Vương - AI Marketing Dễ Dàng

**Version:** 1.0 | **Date:** 30/12/2025

---

## 1. VISUAL SITEMAP

```
binhvuong.vn/
│
├── / (Homepage)
│
├── /khoa-hoc/ ────────────────────────── Courses Listing
│   ├── /ai-marketing-thuc-chien/
│   ├── /automation-masterclass/
│   └── /[course-slug]/dang-ky/
│
├── /blog/ ────────────────────────────── Blog Listing (All Posts)
│   │
│   ├── /ai-automation/ ──────────── Category: AI & Automation
│   │   └── /ai-automation/[post-slug]/
│   │
│   ├── /marketing/ ──────────────── Category: Marketing
│   │   └── /marketing/[post-slug]/
│   │
│   ├── /content/ ────────────────── Category: Content
│   │   └── /content/[post-slug]/
│   │
│   ├── /quan-ly-van-hanh/ ───────── Category: Quản lý & Vận hành
│   │   └── /quan-ly-van-hanh/[post-slug]/
│   │
│   ├── /deepwork/ ───────────────── Category: Deep Work
│   │   └── /deepwork/[post-slug]/
│   │
│   └── /reviews-sach/ ───────────── Category: Reviews Sách
│       └── /reviews-sach/[post-slug]/
│
├── /hub/ ─────────────────────────────── Content Hubs (Pillar Pages)
│   ├── /hub/ai-marketing-co-ban/
│   ├── /hub/automation-playbook/
│   ├── /hub/deep-work-system/
│   ├── /hub/content-marketing-mastery/
│   └── /hub/seo-cho-nguoi-moi/
│
├── /tools/ ───────────────────────────── AI & Tools Listing
│   ├── /extensions/
│   │   ├── /focus-to-notion/
│   │   ├── /focus-to-ggsheet/
│   │   └── /webhook-to-n8n/
│   │
│   ├── /crm/
│   │   ├── /phong-kham/
│   │   └── /bat-dong-san/
│   │
│   └── /seo/
│       └── /seo-checker/
│
├── /case-study/ ──────────────────────── Case Studies Listing
│   ├── /phong-kham-abc-tang-200-lead/
│   ├── /trung-tam-giao-duc-xyz/
│   ├── /cong-ty-bds-def/
│   ├── /[case-slug-4]/
│   └── /[case-slug-5]/
│
├── /tai-nguyen/ ──────────────────────── Resources Hub
│   ├── /ebook/
│   ├── /template/
│   └── /checklist/
│
├── /ve-toi/ ──────────────────────────── About Me
```

---

## 2. URL STRUCTURE RULES

| Page Type          | URL Pattern           | Example                           |
| ------------------ | --------------------- | --------------------------------- |
| Homepage           | `/`                   | binhvuong.vn/                     |
| Blog Listing       | `/blog/`              | /blog/                            |
| Category           | `[category]/`         | /ai-automation/                   |
| Blog Post          | `/[category]/[slug]/` | /ai-automation/huong-dan-chatgpt/ |
| Hub Page           | `/hub/[slug]/`        | /hub/ai-marketing-co-ban/         |
| Course Listing     | `/khoa-hoc/`          | /khoa-hoc/                        |
| Course Page        | `/[slug]/`            | /ai-marketing-thuc-chien/         |
| Tools Listing      | `/tools/`             | /tools/                           |
| Tool Page          | `/[type]/[slug]/`     | /crm/phong-kham/                  |
| Case Study Listing | `/case-study/`        | /case-study/                      |
| Case Study Page    | `/[slug]/`            | /phong-kham-abc/                  |
| Resource           | `[type]/`             | /ebook/                           |
| Static Page        | `/[slug]/`            | /ve-toi/                          |

### URL Rules

✅ **DO:**

- Luôn có trailing slash `/`
- Slug tiếng Việt không dấu, dùng dấu gạch ngang
- Lowercase toàn bộ
- Ngắn gọn, descriptive

❌ **DON'T:**

- Không có date trong URL
- Không dùng underscore `_`
- Không viết hoa
- Không dùng từ stop words (cua, cac, va...)

---

## 3. PAGE TYPES & TEMPLATES

### 3.1 Static Pages (Astro Pages)

| Page     | File                  | Template | Priority |
| -------- | --------------------- | -------- | -------- |
| Homepage | `pages/index.astro`   | Custom   | P0       |
| About    | `pages/ve-toi.astro`  | About    | P1       |
| Contact  | `pages/lien-he.astro` | Contact  | P2       |

### 3.2 Dynamic Collections (Content Collections)

| Collection    | Path                            | Template        | Priority |
| ------------- | ------------------------------- | --------------- | -------- |
| Blog Posts    | `pages/[category]/[slug].astro` | SinglePost      | P0       |
| Blog Category | `pages/[category]/index.astro`  | CategoryListing | P0       |
| Blog Listing  | `pages/blog/index.astro`        | BlogListing     | P0       |
| Hub Pages     | `pages/hub/[slug].astro`        | HubPage         | P1       |
| Courses       | `pages/[slug].astro`            | CourseLanding   | P1       |
| Tools         | `pages/[type]/[slug].astro`     | ToolPage        | P1       |
| Case Studies  | `pages/[slug].astro`            | CaseStudy       | P2       |

---

## 4. CONTENT COLLECTIONS SCHEMA

### 4.1 Posts Collection

```typescript
// src/content/config.ts
const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    category: z.enum([
      "ai-automation",
      "marketing",
      "content",
      "quan-ly-van-hanh",
      "deepwork",
      "reviews-sach",
    ]),
    featuredImage: z.string(),
    publishDate: z.date(),
    updatedDate: z.date().optional(),
    author: z.string().default("Bình Vương"),
    readingTime: z.number(), // minutes
    tags: z.array(z.string()),
    relatedPosts: z.array(z.string()).optional(),
    contentUpgrade: z
      .object({
        enabled: z.boolean(),
        title: z.string(),
        downloadUrl: z.string(),
      })
      .optional(),
    seo: z.object({
      metaTitle: z.string(),
      metaDescription: z.string(),
      ogImage: z.string().optional(),
    }),
  }),
});
```

### 4.2 Courses Collection

```typescript
const courses = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    price: z.number(),
    originalPrice: z.number().optional(),
    currency: z.string().default("VND"),
    featuredImage: z.string(),
    previewVideo: z.string().optional(),
    curriculum: z.array(
      z.object({
        moduleTitle: z.string(),
        lessons: z.array(z.string()),
        duration: z.string(),
      }),
    ),
    instructor: z.object({
      name: z.string(),
      avatar: z.string(),
      bio: z.string(),
    }),
    testimonials: z.array(
      z.object({
        name: z.string(),
        avatar: z.string().optional(),
        quote: z.string(),
        rating: z.number(),
      }),
    ),
    faq: z.array(
      z.object({
        question: z.string(),
        answer: z.string(),
      }),
    ),
    features: z.array(z.string()),
    guarantee: z.string().optional(),
    externalUrl: z.string(), // Link to course platform
  }),
});
```

### 4.3 Tools Collection

```typescript
const tools = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(["extensions", "crm", "seo", "productivity"]),
    icon: z.string(), // emoji or icon name
    featuredImage: z.string(),
    screenshots: z.array(z.string()).optional(),
    features: z.array(z.string()),
    pricing: z.object({
      isFree: z.boolean(),
      price: z.string().optional(), // "99k/tháng"
    }),
    demoUrl: z.string().optional(),
    downloadUrl: z.string().optional(),
    chromeStoreUrl: z.string().optional(),
    reviews: z
      .array(
        z.object({
          name: z.string(),
          rating: z.number(),
          comment: z.string(),
        }),
      )
      .optional(),
    relatedPosts: z.array(z.string()).optional(),
  }),
});
```

### 4.4 Case Studies Collection

```typescript
const caseStudies = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    client: z.string(),
    clientLogo: z.string().optional(),
    industry: z.enum([
      "healthcare",
      "education",
      "sme",
      "real-estate",
      "other",
    ]),
    featuredImage: z.string(),
    challenge: z.string(),
    solution: z.string(),
    results: z.array(
      z.object({
        metric: z.string(),
        before: z.string(),
        after: z.string(),
        change: z.string(), // "+200%"
      }),
    ),
    testimonial: z
      .object({
        quote: z.string(),
        name: z.string(),
        title: z.string(),
        avatar: z.string().optional(),
      })
      .optional(),
    timeline: z.string(), // "3 tháng"
    services: z.array(z.string()), // ["AI Chatbot", "Email Automation"]
  }),
});
```

### 4.5 Hubs Collection

```typescript
const hubs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    featuredImage: z.string(),
    chapters: z.array(
      z.object({
        title: z.string(),
        slug: z.string(),
        duration: z.string(),
        excerpt: z.string(),
      }),
    ),
    totalReadingTime: z.string(),
    leadMagnet: z
      .object({
        title: z.string(),
        description: z.string(),
        downloadUrl: z.string(),
      })
      .optional(),
    relatedHubs: z.array(z.string()).optional(),
  }),
});
```

---

## 5. NAVIGATION STRUCTURE

### 5.1 Main Menu (Desktop)

```
┌─────────────────────────────────────────────────────────────────────────┐
│ [Logo]  [Trang chủ] [Khóa học▾] [Blog▾] [AI & Tools▾] [Về tôi]  [CTA]  │
└─────────────────────────────────────────────────────────────────────────┘
```

### 5.2 Mega Menu - Blog

```
┌─────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  CHUYÊN MỤC           CONTENT HUBS              BÀI VIẾT MỚI           │
│                                                                         │
│  ⚡ AI & Automation    📚 AI Marketing           [Thumbnail]            │
│  📈 Marketing             Fundamentals           Tiêu đề bài mới        │
│  ✍️ Content               12 chapters            nhất ở đây...          │
│  🏢 Quản lý & VH                                                        │
│  🎯 Deep Work          🔄 Automation             [Đọc ngay →]           │
│  📖 Reviews Sách          Playbook                                      │
│                           10 chapters                                   │
│  [Xem tất cả →]                                                         │
│                        🧘 Deep Work System                              │
│                           8 chapters                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 5.3 Mega Menu - AI & Tools

```
┌─────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  🔌 EXTENSIONS              💼 BUSINESS TOOLS        🔍 SEO TOOLS       │
│                                                                         │
│  Focus to Notion            MiniCRM Phòng Khám       SEO Checker        │
│  → Quản lý task             → Từ 99k/tháng           → FREE             │
│  → FREE                                                                 │
│                             MiniCRM Bất Động Sản     [Kiểm tra ngay →]  │
│  Focus to GGSheet           → Từ 99k/tháng                              │
│  → FREE                                                                 │
│                                                                         │
│  Webhook to n8n                                                         │
│  → FREE                                                                 │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

### 5.4 Mobile Navigation

```
┌─────────────────────────────┐
│ [Logo]           [🔍] [☰]   │
├─────────────────────────────┤
│                             │
│  Trang chủ                  │
│                             │
│  Khóa học              [▼]  │
│  ├─ AI Marketing Thực Chiến │
│  └─ Automation Masterclass  │
│                             │
│  Blog                  [▼]  │
│  ├─ 📂 Chuyên mục           │
│  │  ├─ AI & Automation      │
│  │  ├─ Marketing            │
│  │  ├─ Content              │
│  │  ├─ Quản lý & VH         │
│  │  ├─ Deep Work            │
│  │  └─ Reviews Sách         │
│  │                          │
│  └─ 📚 Content Hubs         │
│     ├─ AI Marketing Fund.   │
│     ├─ Automation Playbook  │
│     └─ Deep Work System     │
│                             │
│  AI & Tools            [▼]  │
│  ├─ Extensions              │
│  ├─ Business Tools          │
│  └─ SEO Tools               │
│                             │
│  Về tôi                     │
│                             │
│  ─────────────────────────  │
│                             │
│  [  TẢI EBOOK MIỄN PHÍ  ]   │
│                             │
│  [FB] [LinkedIn] [Zalo]     │
│                             │
└─────────────────────────────┘
```

---

## 6. FOOTER STRUCTURE

```
┌─────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  [Logo]                  BLOG           TOOLS         LIÊN KẾT          │
│                                                                         │
│  Bình Vương              AI & Auto      Focus to      Về tôi            │
│  AI Marketing Dễ Dàng    Marketing      Notion        Liên hệ           │
│                          Content        MiniCRM       Case Study        │
│  Simple but Optimal      Deep Work      SEO Checker   Khóa học          │
│                          Reviews                                        │
│  [FB] [LI] [Zalo]                      KHÓA HỌC                         │
│                                        AI Marketing                     │
│                                        Automation                       │
│                                                                         │
│  ─────────────────────────────────────────────────────────────────────  │
│                                                                         │
│  © 2025 Bình Vương • vuongnguyenbinh@gmail.com • 096 373 8833          │
│                                                                         │
│  [Logo Bộ Công Thương]                                                  │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 7. SEO & TECHNICAL NOTES

### 7.1 Canonical URLs

- Homepage: `https://binhvuong.vn/`
- Blog post: `https://binhvuong.vn/blog/[category]/[slug]/`
- Category: `https://binhvuong.vn/blog/[category]/`

### 7.2 Sitemap.xml Generation

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Static pages -->
  <url>
    <loc>https://binhvuong.vn/</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>

  <!-- Blog posts - auto-generated -->
  <url>
    <loc>https://binhvuong.vn/blog/ai-automation/huong-dan-chatgpt/</loc>
    <lastmod>2025-12-30</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>

  <!-- Hub pages -->
  <url>
    <loc>https://binhvuong.vn/hub/ai-marketing-co-ban/</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>
```

### 7.3 Robots.txt

```
User-agent: *
Allow: /

Sitemap: https://binhvuong.vn/sitemap.xml

# Disallow
Disallow: /thank-you/
Disallow: /admin/
Disallow: /api/
```

### 7.4 Internal Linking Strategy

**Hub → Posts:** Mỗi Hub page link đến 10-15 related posts
**Post → Hub:** Mỗi post link ngược về Hub parent
**Post → Post:** 3-4 related posts cuối bài
**Post → Course:** CTA box khi relevant
**Post → Tool:** Mention khi relevant

---

## 8. BREADCRUMB STRUCTURE

| Page Type    | Breadcrumb                    |
| ------------ | ----------------------------- |
| Homepage     | (none)                        |
| Blog Listing | Trang chủ                     |
| Category     | Trang chủ > Blog              |
| Blog Post    | Trang chủ > Blog > [Category] |
| Hub          | Trang chủ > Hub               |
| Course       | Trang chủ > Khóa học          |
| Tool         | Trang chủ > Tools > [Type]    |
| Case Study   | Trang chủ > Case Study        |

---

**Document Version:** 1.0  
**Last Updated:** 30/12/2025
