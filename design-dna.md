# DESIGN DNA DOCUMENT (V2.1)

## Bình Vương - AI Marketing Dễ Dàng

**Version:** 2.1 | **Date:** 31/12/2025  
**Update:** Light/Dark Mode Support + Section-based Backgrounds + Motion Guidelines

---

## 1. CORE PHILOSOPHY

### 1.1 Design Direction

| Attribute    | Value                                                       |
| ------------ | ----------------------------------------------------------- |
| **Style**    | Tech-minimalism với Light Mode mặc định, Dark Mode tùy chọn |
| **Spirit**   | "Simple but Optimal" (Đơn giản nhưng Tối ưu)                |
| **Keywords** | Data Flow, Automation, Connection, AI-Powered               |
| **Mood**     | Professional, Technical, Trustworthy, Modern                |

### 1.2 Design Pillars

| Pillar        | Description                     | Application                            |
| ------------- | ------------------------------- | -------------------------------------- |
| **Depth**     | Không gian có chiều sâu, layers | Multi-layer backgrounds, glows, blurs  |
| **Flow**      | Dòng chảy dữ liệu, kết nối      | Animated particles, connection lines   |
| **Clarity**   | Thông tin rõ ràng               | Clean typography, proper hierarchy     |
| **Tech-Vibe** | Cảm giác công nghệ              | Scanlines, grid patterns, glow effects |

---

## 2. COLOR SYSTEM

### 2.1 Core Palette (Dark Mode - Default)

```css
:root {
  /* Base Colors */
  --charcoal: #1e1e2a; /* Nền chính */
  --charcoal-light: #27272a; /* Nền card */
  --charcoal-lighter: #3f3f46; /* Nền hover */

  /* Brand Colors */
  --binh-vuong-red: #da251d; /* Màu thương hiệu chính */
  --red-hover: #ef4444; /* Hover state */
  --red-glow: rgba(218, 37, 29, 0.2); /* Glow effect */

  /* Text Colors */
  --text-white: #ffffff; /* Tiêu đề */
  --text-gray: #d1d5db; /* Body text */
  --text-muted: #9ca3af; /* Meta text */

  /* Border & Lines */
  --line-color: #374151; /* Đường kẻ, viền */
  --border-subtle: rgba(255, 255, 255, 0.1);
}
```

### 2.2 Accent Palette (Semantic Colors)

```css
:root {
  /* Functional Accents */
  --blue-trust: #3b82f6; /* Web, Video, Tech */
  --green-growth: #10b981; /* Success, Money, Sheet */
  --yellow-attention: #eab308; /* Ads, Warning, Affiliate */
  --purple-ai: #8b5cf6; /* AI, Brain, Automation */

  /* Glow Variants (20% opacity) */
  --blue-glow: rgba(59, 130, 246, 0.2);
  --green-glow: rgba(16, 185, 129, 0.2);
  --yellow-glow: rgba(234, 179, 8, 0.2);
  --purple-glow: rgba(139, 92, 246, 0.2);
}
```

### 2.3 Light Mode (Optional Toggle)

```css
.light-mode {
  --charcoal: #ffffff;
  --charcoal-light: #f9fafb;
  --charcoal-lighter: #f3f4f6;
  --text-white: #1e1e2a;
  --text-gray: #4b5563;
  --text-muted: #6b7280;
  --line-color: #e5e7eb;
  --border-subtle: rgba(0, 0, 0, 0.1);
}
```

---

## 3. BACKGROUND & ATMOSPHERE

### 3.1 Layer Structure (Bottom to Top)

```
Layer 1: Base Color (#1E1E2A)
    ↓
Layer 2: Vignette (radial gradient - darken edges)
    ↓
Layer 3: Texture (Scanlines/Grid pattern - 5% opacity)
    ↓
Layer 4: Glow Blobs (Animated blur circles)
    ↓
Layer 5: Content
```

### 3.2 Implementation (Tailwind CSS)

```html
<!-- Background Container -->
<div class="relative min-h-screen bg-[#1E1E2A] overflow-hidden">
  <!-- Layer 2: Vignette -->
  <div
    class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_#1E1E2A_70%)]"
  ></div>

  <!-- Layer 3: Scanlines Texture (5% opacity) -->
  <div
    class="absolute inset-0 opacity-[0.03]"
    style="background-image: repeating-linear-gradient(
         0deg,
         transparent,
         transparent 2px,
         rgba(255,255,255,0.03) 2px,
         rgba(255,255,255,0.03) 4px
       )"
  ></div>

  <!-- Layer 3b: Grid Pattern (optional) -->
  <div
    class="absolute inset-0 opacity-[0.02]"
    style="background-image: 
         linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
         linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px);
         background-size: 50px 50px;"
  ></div>

  <!-- Layer 4: Glow Blobs -->
  <div
    class="absolute -top-40 -right-40 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] animate-pulse"
  ></div>
  <div
    class="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]"
  ></div>
  <div
    class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px]"
  ></div>

  <!-- Content Layer -->
  <div class="relative z-10">
    <!-- Page content here -->
  </div>
</div>
```

### 3.3 Noise Texture (Alternative)

```css
.noise-texture {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  opacity: 0.03;
}
```

---

## 4. TYPOGRAPHY

### 4.1 Font Family

```css
@import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap");

:root {
  --font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### 4.2 Type Scale

| Element         | Size    | Weight          | Color    | Line Height |
| --------------- | ------- | --------------- | -------- | ----------- |
| H1 (Hero)       | 48-64px | 800 (ExtraBold) | White    | 1.1         |
| H2 (Section)    | 32-40px | 700 (Bold)      | White    | 1.2         |
| H3 (Card Title) | 20-24px | 700 (Bold)      | White    | 1.3         |
| H4 (Subtitle)   | 18px    | 600 (SemiBold)  | White    | 1.4         |
| Body Large      | 18px    | 400 (Regular)   | Gray-300 | 1.7         |
| Body            | 16px    | 300-400         | Gray-300 | 1.6         |
| Small           | 14px    | 400             | Gray-400 | 1.5         |
| Caption         | 12px    | 500             | Gray-500 | 1.4         |

### 4.3 Text Styling

```css
/* Headings */
.heading-display {
  @apply font-extrabold text-white tracking-tight;
}

/* Body text with proper contrast on dark */
.body-text {
  @apply font-light text-gray-300 leading-relaxed;
}

/* Accent text */
.text-accent {
  @apply text-[#DA251D] font-semibold;
}

/* Gradient text effect */
.gradient-text {
  @apply bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent;
}
```

---

## 5. UI COMPONENTS

### 5.1 Cards

```css
/* Base Card */
.card {
  @apply relative bg-white/5 backdrop-blur-sm 
         border border-white/10 rounded-xl
         shadow-inner transition-all duration-300;
}

/* Card Hover */
.card:hover {
  @apply bg-white/10 border-white/20
         shadow-lg shadow-red-500/5;
}

/* Glass Card (more blur) */
.card-glass {
  @apply bg-charcoal-light/50 backdrop-blur-md
         border border-white/10 rounded-xl;
}
```

### 5.2 Buttons

```css
/* Primary Button */
.btn-primary {
  @apply relative overflow-hidden
         bg-[#DA251D] hover:bg-[#EF4444]
         text-white font-semibold
         px-6 py-3 rounded-lg
         transition-all duration-200
         shadow-lg shadow-red-500/25
         hover:shadow-red-500/40
         hover:-translate-y-0.5;
}

/* Primary Button Glow Effect */
.btn-primary::before {
  content: "";
  @apply absolute inset-0 
         bg-gradient-to-r from-transparent via-white/20 to-transparent
         -translate-x-full
         transition-transform duration-500;
}
.btn-primary:hover::before {
  @apply translate-x-full;
}

/* Ghost Button */
.btn-ghost {
  @apply border border-white/20 hover:border-white/40
         text-white hover:bg-white/5
         px-6 py-3 rounded-lg
         transition-all duration-200;
}

/* Icon Button */
.btn-icon {
  @apply w-10 h-10 rounded-lg
         bg-white/5 hover:bg-white/10
         border border-white/10
         flex items-center justify-center
         text-gray-400 hover:text-white
         transition-all duration-200;
}
```

### 5.3 Input Fields

```css
/* Text Input */
.input {
  @apply w-full px-4 py-3
         bg-white/5 border border-white/10
         rounded-lg text-white
         placeholder-gray-500
         focus:outline-none focus:border-[#DA251D]/50
         focus:ring-2 focus:ring-[#DA251D]/20
         transition-all duration-200;
}

/* Input with icon */
.input-with-icon {
  @apply pl-12; /* Space for icon */
}
```

### 5.4 Tags & Badges

```css
/* Category Tag */
.tag {
  @apply inline-flex items-center gap-1.5
         px-3 py-1 rounded-full
         text-xs font-semibold uppercase tracking-wide;
}

.tag-red {
  @apply bg-red-500/20 text-red-400;
}
.tag-blue {
  @apply bg-blue-500/20 text-blue-400;
}
.tag-green {
  @apply bg-green-500/20 text-green-400;
}
.tag-purple {
  @apply bg-purple-500/20 text-purple-400;
}
.tag-yellow {
  @apply bg-yellow-500/20 text-yellow-400;
}

/* Status Badge */
.badge {
  @apply inline-flex items-center gap-1
         px-2 py-0.5 rounded text-xs font-medium;
}

.badge-free {
  @apply bg-green-500/20 text-green-400;
}
.badge-pro {
  @apply bg-purple-500/20 text-purple-400;
}
```

### 5.5 Icon Containers

```css
/* Icon in colored container */
.icon-box {
  @apply w-12 h-12 rounded-xl
         flex items-center justify-center
         transition-all duration-200;
}

.icon-box-red {
  @apply bg-red-500/20 text-red-400;
}
.icon-box-blue {
  @apply bg-blue-500/20 text-blue-400;
}
.icon-box-green {
  @apply bg-green-500/20 text-green-400;
}
.icon-box-purple {
  @apply bg-purple-500/20 text-purple-400;
}

/* Animated icon */
.icon-animated {
  @apply animate-pulse;
}
```

---

## 6. MOTION & ANIMATION

### 6.1 Data Flow Animation (Core Feature)

Hiệu ứng hạt dữ liệu chạy trên đường nối - đặc trưng của brand.

```jsx
// React/Astro Component
const DataFlowLine = ({
  path,
  color = "#DA251D",
  duration = "2s",
  delay = "0s",
}) => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none">
    {/* Static path */}
    <path
      d={path}
      stroke="#374151"
      strokeWidth="1"
      fill="none"
      strokeDasharray="4 4"
    />
    {/* Animated dot */}
    <circle r="3" fill={color}>
      <animateMotion
        dur={duration}
        repeatCount="indefinite"
        path={path}
        begin={delay}
      />
    </circle>
    {/* Glow trail */}
    <circle r="6" fill={color} opacity="0.3">
      <animateMotion
        dur={duration}
        repeatCount="indefinite"
        path={path}
        begin={delay}
      />
    </circle>
  </svg>
);
```

### 6.2 Typing Effect

```javascript
// Typing animation config
const typingConfig = {
  speed: 25,           // ms per character
  pauseOnPunctuation: 300, // ms pause on . , ! ?
  pauseOnNewline: 500, // ms pause on line break
  cursorColor: '#DA251D',
  cursorBlink: '530ms'
};

// CSS for cursor
.typing-cursor::after {
  content: '|';
  @apply text-[#DA251D] animate-pulse ml-0.5;
}
```

### 6.3 Tailwind Animation Extensions

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      animation: {
        "spin-slow": "spin 8s linear infinite",
        "pulse-slow": "pulse 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.5s ease-out",
        "fade-in": "fadeIn 0.5s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        glow: {
          "0%": { opacity: "0.5", transform: "scale(1)" },
          "100%": { opacity: "1", transform: "scale(1.05)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
    },
  },
};
```

### 6.4 Scroll-Triggered Animations

```javascript
// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

// CSS classes
.animate-on-scroll {
  @apply opacity-0 translate-y-8 transition-all duration-700;
}

.animate-on-scroll.visible {
  @apply opacity-100 translate-y-0;
}

// Stagger children
.stagger-children > *:nth-child(1) { transition-delay: 0.1s; }
.stagger-children > *:nth-child(2) { transition-delay: 0.2s; }
.stagger-children > *:nth-child(3) { transition-delay: 0.3s; }
.stagger-children > *:nth-child(4) { transition-delay: 0.4s; }
```

### 6.5 Carousel/Slider Animation

```css
/* Auto-sliding testimonials */
.testimonial-slider {
  @apply flex gap-6 transition-transform duration-500 ease-out;
  animation: slide 9s infinite; /* 3s per slide × 3 slides */
}

@keyframes slide {
  0%,
  30% {
    transform: translateX(0);
  }
  33%,
  63% {
    transform: translateX(-33.333%);
  }
  66%,
  96% {
    transform: translateX(-66.666%);
  }
  100% {
    transform: translateX(0);
  }
}
```

---

## 7. LAYOUT PATTERNS

### 7.1 Section Structure

```html
<section class="relative py-20 lg:py-32">
  <!-- Background effects (per section if needed) -->
  <div
    class="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"
  ></div>

  <div class="container relative z-10">
    <!-- Section Header -->
    <div class="text-center mb-12 lg:mb-16">
      <span class="tag tag-red mb-4">Section Label</span>
      <h2 class="text-3xl lg:text-4xl font-bold text-white mb-4">
        Section Title
      </h2>
      <p class="text-gray-400 max-w-2xl mx-auto">Section description</p>
    </div>

    <!-- Section Content -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <!-- Items -->
    </div>
  </div>
</section>
```

### 7.2 Container Widths

```css
.container {
  @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
}

.container-narrow {
  @apply max-w-4xl mx-auto px-4;
}

.container-wide {
  @apply max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8;
}
```

### 7.3 Grid Systems

```css
/* 2-column feature grid */
.grid-2 {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6;
}

/* 3-column card grid */
.grid-3 {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

/* 4-column post grid */
.grid-4 {
  @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5;
}

/* Bento grid (mixed sizes) */
.grid-bento {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-4;
}
.grid-bento > :first-child {
  @apply col-span-2 row-span-2;
}
```

---

## 8. RESPONSIVE BREAKPOINTS

```css
/* Tailwind defaults */
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
2xl: 1536px /* Wide screens */

/* Custom breakpoints if needed */
xs: 475px   /* Small mobile */
```

---

## 9. ACCESSIBILITY

### 9.1 Focus States

```css
/* Custom focus ring */
.focus-ring {
  @apply focus:outline-none focus:ring-2 focus:ring-[#DA251D]/50 focus:ring-offset-2 focus:ring-offset-[#1E1E2A];
}
```

### 9.2 Color Contrast

- Text on dark background: Minimum 4.5:1 ratio
- Large text: Minimum 3:1 ratio
- #FFFFFF on #1E1E2A = 13.5:1 ✓
- #D1D5DB on #1E1E2A = 9.2:1 ✓
- #DA251D on #1E1E2A = 4.6:1 ✓

### 9.3 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 10. CHECKLIST - DEFINITION OF DONE

Khi xây dựng một trang/component mới, kiểm tra:

- [ ] Nền có đủ layers (vignette, texture, glow)?
- [ ] Font chữ là Inter?
- [ ] Màu đỏ #DA251D dùng đúng cho CTA và highlight?
- [ ] Icons có container với opacity phù hợp?
- [ ] Cards có border subtle và backdrop blur?
- [ ] Buttons có hover state và shadow?
- [ ] Animations smooth và có mục đích?
- [ ] Responsive trên mobile/tablet/desktop?
- [ ] Contrast ratio đạt chuẩn accessibility?
- [ ] Dark mode là default?

---

**Document Version:** 2.0  
**Author:** Claude for Bình Vương  
**Last Updated:** 31/12/2025
