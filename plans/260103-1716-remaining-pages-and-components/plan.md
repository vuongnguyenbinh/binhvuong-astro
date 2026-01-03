# Implementation Plan: Remaining Pages & Component Extraction

**Date:** 2026-01-03
**Branch:** master
**Status:** Ready for implementation

---

## Objective

Build remaining pages (About, Contact, 404) and extract reusable UI components from existing pages following design-dna.md specifications.

---

## Phases Overview

| Phase | Description           | Priority | Files        |
| ----- | --------------------- | -------- | ------------ |
| 1     | Extract UI Components | High     | 8 components |
| 2     | Build About Page      | High     | 1 page       |
| 3     | Build Contact Page    | High     | 1 page       |
| 4     | Build 404 Page        | Medium   | 1 page       |
| 5     | Verification          | High     | -            |

---

## Phase 1: Component Extraction

### Components to Extract

Based on patterns found in existing pages:

#### 1.1 `src/components/ui/Button.astro`

```astro
---
interface Props {
  variant?: 'primary' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  class?: string;
}
---
```

- Primary: bg-bv-red, btn-glow effect
- Ghost: border-white/20, hover:bg-white/5
- Secondary: bg-gray-100 dark:bg-white/10

#### 1.2 `src/components/ui/Badge.astro`

```astro
---
interface Props {
  color?: 'red' | 'blue' | 'green' | 'purple' | 'yellow' | 'orange';
  size?: 'sm' | 'md';
}
---
```

- Pattern: `bg-{color}-500/10 text-{color}-500`

#### 1.3 `src/components/ui/Card.astro`

```astro
---
interface Props {
  hover?: boolean;
  class?: string;
}
---
```

- Base: bg-white dark:bg-charcoal-light/50 border-gray-200 dark:border-white/5
- Hover: hover:border-bv-red/30 hover:shadow-lg

#### 1.4 `src/components/ui/SectionHeader.astro`

```astro
---
interface Props {
  tag?: string;
  tagColor?: string;
  title: string;
  description?: string;
  centered?: boolean;
}
---
```

- Pattern: Badge + H2 + description

#### 1.5 `src/components/ui/GradientCTA.astro`

```astro
---
interface Props {
  title: string;
  description?: string;
  primaryUrl: string;
  primaryText: string;
  secondaryUrl?: string;
  secondaryText?: string;
  gradient?: 'red' | 'purple';
}
---
```

- Pattern: py-16 bg-gradient-to-br from-bv-red to-orange-500

#### 1.6 `src/components/ui/Breadcrumb.astro`

```astro
---
interface Props {
  items: Array<{ label: string; href?: string }>;
}
---
```

#### 1.7 `src/components/ui/Input.astro`

```astro
---
interface Props {
  type?: 'text' | 'email' | 'tel';
  name: string;
  placeholder?: string;
  required?: boolean;
}
---
```

- Pattern from homepage email input

#### 1.8 `src/components/ui/Textarea.astro`

```astro
---
interface Props {
  name: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}
---
```

---

## Phase 2: About Page (`/gioi-thieu/`)

### File: `src/pages/gioi-thieu.astro`

### Sections

1. **Breadcrumb**
   - Home > Giới thiệu

2. **Hero Section**
   - Photo (left) with glow effect
   - Intro text (right)
   - Stats: 6+ năm, 300+ doanh nghiệp, 1000+ subscribers

3. **Story Section**
   - Journey timeline or narrative
   - Key milestones

4. **Skills/Expertise Grid**
   - AI Marketing, Automation, Content, Analytics
   - Icon boxes with descriptions

5. **Values Section**
   - 3 core values with icons

6. **CTA Section**
   - GradientCTA component
   - "Liên hệ ngay" + "Xem blog"

### Design DNA Compliance

- Background layers with glow blobs
- Cards with backdrop-blur
- Inter font, proper heading hierarchy
- Dark mode support

---

## Phase 3: Contact Page (`/lien-he/`)

### File: `src/pages/lien-he.astro`

### Layout: 2-column (7+5 grid)

### Left Column (Form)

1. **Breadcrumb**
2. **Section Header**
   - "Liên hệ với tôi"

3. **Contact Form** (Alpine.js validation)

   ```
   - Họ và tên (required)
   - Email (required, validate)
   - Số điện thoại (optional)
   - Chủ đề (select)
   - Nội dung (textarea, required)
   - Submit button
   ```

4. **Form States**
   - Loading spinner
   - Success message
   - Error message

### Right Column (Sidebar)

1. **Contact Info Card**
   - Zalo: 0963738833
   - Email: binhvuong@example.com
   - Location: TP.HCM, Vietnam

2. **Social Links**
   - Facebook, YouTube, LinkedIn

3. **FAQ Section**
   - 3-4 common questions
   - Alpine.js accordion

### Form Handler

- Use Formspree or custom API endpoint
- Client-side validation with Alpine.js

---

## Phase 4: 404 Page

### File: `src/pages/404.astro`

### Content

1. **Centered layout**
2. **Icon/Illustration** (text-based, e.g., "404" large text)
3. **Message**: "Trang không tồn tại"
4. **Description**: "Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển."
5. **Buttons**:
   - "Về trang chủ" (primary)
   - "Xem blog" (ghost)

### Design

- Minimal, centered
- Consistent with brand
- Dark mode support

---

## Implementation Order

```
1. src/components/ui/Button.astro
2. src/components/ui/Badge.astro
3. src/components/ui/Card.astro
4. src/components/ui/Input.astro
5. src/components/ui/Textarea.astro
6. src/components/ui/Breadcrumb.astro
7. src/components/ui/SectionHeader.astro
8. src/components/ui/GradientCTA.astro
9. src/pages/gioi-thieu.astro
10. src/pages/lien-he.astro
11. src/pages/404.astro
12. npm run build (verify)
```

---

## Design DNA Checklist

For each page, verify:

- [ ] Background layers (base, vignette, glow blobs)
- [ ] Inter font family
- [ ] Brand red #DA251D for CTAs
- [ ] Cards with border-white/10, backdrop-blur
- [ ] Buttons with btn-glow effect
- [ ] Dark mode compatibility
- [ ] Responsive (mobile, tablet, desktop)
- [ ] Accessibility (focus-ring, aria-labels)
- [ ] Vietnamese locale

---

## File Structure After Implementation

```
src/
├── components/
│   ├── global/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   └── ZaloFloat.astro
│   └── ui/
│       ├── Button.astro
│       ├── Badge.astro
│       ├── Card.astro
│       ├── Input.astro
│       ├── Textarea.astro
│       ├── Breadcrumb.astro
│       ├── SectionHeader.astro
│       └── GradientCTA.astro
├── pages/
│   ├── gioi-thieu.astro      (NEW)
│   ├── lien-he.astro         (NEW)
│   ├── 404.astro             (NEW)
│   └── ... (existing)
```

---

## Success Criteria

1. Build passes with 0 errors
2. All pages render correctly in light/dark mode
3. Contact form validates properly
4. Responsive on all breakpoints
5. Components are reusable and typed

---

## Notes

- Skip /dich-vu/ (Services) page for now - not critical
- Use existing page patterns as reference
- Don't over-extract - only extract patterns used 3+ times
- Keep components simple, avoid over-engineering
