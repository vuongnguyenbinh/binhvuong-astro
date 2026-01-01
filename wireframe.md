# WIREFRAME DOCUMENTATION V3.0

## Bình Vương Blog - AI Marketing Dễ Dàng

**Version:** 3.0 | **Date:** 31/12/2025  
**Tech Stack:** Astro + Tailwind CSS + Keystatic CMS

---

## 1. GLOBAL COMPONENTS

### 1.1 Header (All Pages)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [Logo]  Bình Vương     Nav: Home | Khóa học | Blog | AI&Tools | Về tôi    │
│  Simple but Optimal     [🔍 Tìm kiếm...] [🌙] [📧 Đăng ký]  [≡]            │
└─────────────────────────────────────────────────────────────────────────────┘
```

| Element      | Specs                                            |
| ------------ | ------------------------------------------------ |
| Height       | 64px mobile, 80px desktop                        |
| Position     | Sticky top-0 z-50                                |
| Background   | bg-white/80 dark:bg-charcoal/80 backdrop-blur-xl |
| Logo         | Nested circles + Brand name + Tagline            |
| Nav          | 5 items, hidden on mobile                        |
| Search       | Input với icon, hidden < md                      |
| Theme Toggle | Icon button, sun/moon                            |
| CTA          | "📧 Đăng ký" button với glow                     |

### 1.2 Footer (All Pages)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [Logo] Bình Vương          Blog           Tools          Liên kết         │
│  Description text...        - AI & Auto    - Focus2Notion - Về tôi         │
│                             - Marketing    - MiniCRM      - Liên hệ        │
│  [FB] [LI] [Zalo] [YT]     - Content      - SEO Checker  - Case Study     │
├─────────────────────────────────────────────────────────────────────────────┤
│  © 2025 Bình Vương • email • phone              [Đã đăng ký Bộ Công Thương]│
└─────────────────────────────────────────────────────────────────────────────┘
```

- 4 columns: Brand + 3 link groups
- Social Icons: FB, LinkedIn, Zalo, YouTube (SVG)
- No author bio in footer (removed per request)

---

## 2. PAGE: HOMEPAGE

**URL:** `/`

### Section Flow:

1. Hero (Email capture + Testimonial compact)
2. Featured Posts (Backlinko style)
3. Content Hubs (5 category cards)
4. Ebook CTA (với ảnh mockup)
5. Tools & Extensions (với link category)
6. Latest Posts (Tabs với link category)
7. Testimonials (Auto-sliding)
8. Case Studies (3 cards)
9. About Me
10. Newsletter Banner (Compact, no form)
11. Footer

### 2.1 Hero Section

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  [Badge: AI Marketing Dễ Dàng]              ┌─────────────────────────┐    │
│                                             │  [300+]        [1,000+] │    │
│  Đơn giản nhưng Tối ưu                      │  ┌─────────────────┐   │    │
│                                             │  │ "Quote..." Name │   │    │
│  Description text...                        │  └─────────────────┘   │    │
│  [Email input        ] [Đăng ký ngay]       └─────────────────────────┘    │
│  ✓ Miễn phí • ✓ Không spam                  (Floating cards with animation)│
└─────────────────────────────────────────────────────────────────────────────┘
```

- Testimonial: Compact card, centered
- Stats: float-1 và float-2 animations
- Background: Gradient + Grid pattern + Glow blobs

### 2.2 Content Hubs (Thay Editor's Picks)

```
  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐
  │ 🤖 AI   │  │ ⚡ Auto │  │ 🎯 Deep │  │ ✍️ Cont │  │ 🔍 SEO  │
  │ 12 bài →│  │ 8 bài → │  │ 6 bài → │  │ 10 bài →│  │ 15 bài →│
  └─────────┘  └─────────┘  └─────────┘  └─────────┘  └─────────┘
```

- Grid: lg:grid-cols-5
- Links: /hub/{slug}/
- Each card: Icon + Title + Count + Arrow

---

## 3. PAGE: SINGLE POST

**URL:** `/blog/{category}/{slug}/`

### Layout:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  HEADER (Same as Homepage)                                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│  BREADCRUMB: Home / Blog / Category / Title                                │
├─────────────────────────────────────────────────────────────────────────────┤
│  ┌─────────┐  ┌───────────────────────────────┐  ┌─────────────────────┐  │
│  │ TOC     │  │ ARTICLE                       │  │ SIDEBAR             │  │
│  │ • Intro │  │ [Cat] • 15min • Date          │  │ Newsletter CTA      │  │
│  │ • H2    │  │ # Main Title                  │  │ Related Posts       │  │
│  │ • H2    │  │ Excerpt...                    │  │ Popular Tags        │  │
│  │─────────│  │ [IMAGE]                       │  │                     │  │
│  │ SHARE   │  │ ## Section 1                  │  │                     │  │
│  │ [Icons] │  │ Content...                    │  │                     │  │
│  └─────────┘  └───────────────────────────────┘  └─────────────────────┘  │
│  (3 col)             (6 col)                          (3 col)              │
├─────────────────────────────────────────────────────────────────────────────┤
│  RELATED POSTS: 4 cards horizontal                                         │
├─────────────────────────────────────────────────────────────────────────────┤
│  FOOTER (Same as Homepage)                                                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Features:

- Reading Progress Bar (fixed dưới header)
- TOC with active state on scroll
- Share buttons: FB, Twitter, LinkedIn, Copy
- Callout boxes: Info (blue), Warning (yellow), Tip (green)
- Tags at bottom

---

## 4. PAGE: BLOG LISTING

**URL:** `/blog/` or `/blog/{category}/`

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  # Blog / {Category Name}                                                  │
│  [Tất cả] [AI & Auto] [Marketing] [Content] [Deep Work]  ← Tab links       │
│                                                                             │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐                          │
│  │ Post 1  │ │ Post 2  │ │ Post 3  │ │ Post 4  │                          │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘                          │
│  ... more posts ...                                                        │
│  [← Prev] [1] [2] [3] ... [Next →]                                        │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 5. PAGE: CONTENT HUB

**URL:** `/hub/{slug}/`

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  🤖 AI Marketing Fundamentals                                              │
│  12 bài viết • 2.5 giờ đọc                                                 │
│                                                                             │
│  [WHAT YOU'LL LEARN: Point 1 • Point 2 • Point 3]                          │
│                                                                             │
│  CHAPTERS:                                                                  │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ 1. Introduction to AI Marketing                          [10 min] → │   │
│  │ 2. AI Tools Overview                                     [15 min] → │   │
│  │ 3. ChatGPT for Marketers                                 [20 min] → │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. PAGE: TOOLS

**URL:** `/tools/`

```
┌─────────────────────────────────────────────────────────────────────────────┐
│  # Tools & Extensions                                                       │
│  [Tất cả] [Free] [Pro]                                                     │
│                                                                             │
│  ┌─────────────────────┐ ┌─────────────────────┐ ┌─────────────────────┐  │
│  │ [IMAGE]        FREE │ │ [IMAGE]         PRO │ │ [IMAGE]        FREE │  │
│  │ Tool Name           │ │ Tool Name           │ │ Tool Name           │  │
│  │ Description         │ │ Description         │ │ Description         │  │
│  │ 👥 Users ⭐ Rating  │ │ 👥 Users ⭐ Rating  │ │ 👥 Users ⭐ Rating  │  │
│  │ [Related posts →]   │ │ [Related posts →]   │ │ [Related posts →]   │  │
│  │ [CTA Button]        │ │ [CTA Button]        │ │ [CTA Button]        │  │
│  └─────────────────────┘ └─────────────────────┘ └─────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 7. BACKGROUND SYSTEM

| Section      | Background Class  | Light           | Dark              |
| ------------ | ----------------- | --------------- | ----------------- |
| Hero         | bg-gradient-hero  | White→Gray      | Charcoal gradient |
| Featured     | bg-white          | #FFF            | #1E1E2A           |
| Content Hubs | bg-section-alt    | #F8FAFC         | #27272A           |
| Ebook        | bg-section-accent | Red/Orange tint | Red glow          |
| Tools        | bg-section-blue   | Blue/Green tint | Blue glow         |
| Latest       | bg-white          | #FFF            | #1E1E2A           |
| Testimonials | bg-section-purple | Purple tint     | Purple glow       |
| Case Studies | bg-section-alt    | #F8FAFC         | #27272A           |
| About        | bg-white          | #FFF            | #1E1E2A           |
| Newsletter   | bg-bv-red         | Solid red       | Solid red         |
| Footer       | bg-gray-100       | #F3F4F6         | #27272A           |

---

## 8. COLOR SYSTEM

### Brand

- BV Red: #DA251D
- BV Red Hover: #EF4444
- Charcoal: #1E1E2A
- Charcoal Light: #27272A

### Categories

- AI & Automation: Purple (#8B5CF6)
- Marketing: Blue (#3B82F6)
- Content: Green (#10B981)
- Deep Work: Yellow (#EAB308)

---

## 9. TYPOGRAPHY

| Element    | Size    | Weight |
| ---------- | ------- | ------ |
| H1 Hero    | 48-64px | 800    |
| H2 Section | 24-32px | 700    |
| H3 Card    | 18-20px | 600    |
| Body       | 16px    | 400    |
| Small      | 14px    | 400    |
| Caption    | 12px    | 500    |

---

## 10. FILE STRUCTURE

```
src/
├── components/
│   ├── global/ (Header, Footer, Search, Theme, Zalo)
│   ├── home/ (Hero, Featured, Hubs, Ebook, Tools, etc.)
│   ├── post/ (Header, TOC, Body, Share, Related)
│   └── ui/ (Button, Card, Badge, Input, Callout)
├── layouts/ (Base, Post, Listing)
├── pages/
│   ├── index.astro
│   ├── blog/[category]/[slug].astro
│   ├── hub/[slug].astro
│   ├── tools/index.astro
│   ├── case-study/[slug].astro
│   └── ve-toi.astro
└── styles/global.css
```

---

## CHANGELOG

| Version | Date       | Changes                                                                   |
| ------- | ---------- | ------------------------------------------------------------------------- |
| 1.0     | 30/12/2025 | Initial wireframes                                                        |
| 2.0     | 31/12/2025 | Dark mode, motion guidelines                                              |
| 3.0     | 31/12/2025 | Light mode default, Content Hubs, Search bar, Tab links, No author footer |
