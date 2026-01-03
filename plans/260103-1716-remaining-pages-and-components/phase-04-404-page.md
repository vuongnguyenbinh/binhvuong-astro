# Phase 4: 404 Error Page

## Overview

Build `/404` error page with centered layout and navigation back to homepage.

---

## File: `src/pages/404.astro`

## Page Structure

### Centered Layout

1. **Large 404 Text**
   - Gradient text effect
   - Animated float effect

2. **Error Message**
   - Title: "Trang không tồn tại"
   - Description: Friendly explanation

3. **Navigation Buttons**
   - Primary: "Về trang chủ" → /
   - Ghost: "Xem blog" → /blog/

4. **Background**
   - Subtle glow blob
   - Dark mode compatible

---

## Implementation

```astro
---
/**
 * 404 Page - Page not found
 */
import BaseLayout from "@/layouts/BaseLayout.astro";
import Header from "@/components/global/Header.astro";
import Footer from "@/components/global/Footer.astro";
import Button from "@/components/ui/Button.astro";
---

<BaseLayout
  title="404 - Trang không tồn tại | Bình Vương"
  description="Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển."
>
  <Header />

  <main class="min-h-screen bg-white dark:bg-charcoal flex items-center justify-center relative overflow-hidden">
    <!-- Background Glow -->
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-bv-red/10 rounded-full blur-[120px]"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 text-center px-4 py-20">
      <!-- 404 Number -->
      <div class="mb-8 animate-float">
        <span class="text-[120px] sm:text-[180px] lg:text-[220px] font-bold leading-none bg-gradient-to-br from-bv-red via-orange-500 to-pink-500 bg-clip-text text-transparent">
          404
        </span>
      </div>

      <!-- Message -->
      <h1 class="text-2xl lg:text-3xl font-bold mb-4 text-gray-900 dark:text-white">
        Trang không tồn tại
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
        Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
        Hãy quay về trang chủ hoặc khám phá blog của tôi.
      </p>

      <!-- Buttons -->
      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button href="/" size="lg">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Về trang chủ
        </Button>
        <Button href="/blog/" variant="ghost" size="lg">
          Xem blog
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Button>
      </div>

      <!-- Helpful Links -->
      <div class="mt-16 pt-8 border-t border-gray-200 dark:border-white/10">
        <p class="text-sm text-gray-500 mb-4">Có thể bạn đang tìm:</p>
        <div class="flex flex-wrap items-center justify-center gap-4 text-sm">
          <a href="/blog/" class="text-gray-600 dark:text-gray-400 hover:text-bv-red transition-colors">
            Blog
          </a>
          <span class="text-gray-300 dark:text-white/20">•</span>
          <a href="/courses/" class="text-gray-600 dark:text-gray-400 hover:text-bv-red transition-colors">
            Khóa học
          </a>
          <span class="text-gray-300 dark:text-white/20">•</span>
          <a href="/tools/" class="text-gray-600 dark:text-gray-400 hover:text-bv-red transition-colors">
            Công cụ
          </a>
          <span class="text-gray-300 dark:text-white/20">•</span>
          <a href="/lien-he/" class="text-gray-600 dark:text-gray-400 hover:text-bv-red transition-colors">
            Liên hệ
          </a>
        </div>
      </div>
    </div>
  </main>

  <Footer />
</BaseLayout>

<style>
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }
  .animate-float {
    animation: float 3s ease-in-out infinite;
  }
</style>
```

---

## Design Notes

1. **Visual Hierarchy**
   - Giant 404 number draws attention
   - Gradient text for visual interest
   - Clear message and actionable buttons

2. **User Experience**
   - Friendly, non-technical language
   - Quick navigation options
   - Helpful links section

3. **Brand Consistency**
   - Uses bv-red brand color
   - Consistent button styles
   - Dark mode support

---

## Verification

```bash
npm run build
# Check /404 route is generated
# Test by visiting non-existent URL
```
