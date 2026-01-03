# Phase 2: About Page

## Overview

Build `/gioi-thieu/` (About) page with hero, story, skills, and CTA sections.

---

## File: `src/pages/gioi-thieu.astro`

## Page Structure

### Section 1: Breadcrumb

```
Trang chủ > Giới thiệu
```

### Section 2: Hero (2-column layout)

**Left (Photo)**

- Circular photo with glow effect
- Floating stats cards

**Right (Content)**

- Badge: "VỀ TÔI"
- Title: "Xin chào, tôi là Bình Vương"
- Description paragraph
- Quick stats row:
  - 6+ năm kinh nghiệm
  - 300+ doanh nghiệp
  - 1,000+ subscribers

### Section 3: Story/Journey

**Content:**

- Timeline or narrative format
- Key milestones:
  - Started in marketing agency
  - Discovered AI & automation
  - Built ODigital Agency
  - Started sharing knowledge

**Design:**

- Alternating left/right or vertical timeline
- Icon boxes for each milestone

### Section 4: Skills/Expertise

**Grid (2x2 or 4-column):**

1. AI Marketing - "Tối ưu hóa marketing với AI"
2. Automation - "Tự động hóa quy trình"
3. Content Strategy - "Xây dựng nội dung chất lượng"
4. Analytics - "Phân tích và đo lường"

**Design:**

- Icon boxes with colored backgrounds
- Brief descriptions

### Section 5: Values

**3 Core Values:**

1. Thực chiến - "Chia sẻ kinh nghiệm thực tế"
2. Đơn giản - "Giải thích phức tạp thành dễ hiểu"
3. Tận tâm - "Luôn hỗ trợ khi bạn cần"

### Section 6: CTA

Use GradientCTA component:

- Title: "Sẵn sàng bắt đầu?"
- Description: "Liên hệ ngay hoặc khám phá thêm nội dung"
- Primary: "Liên hệ ngay" → /lien-he/
- Secondary: "Xem blog" → /blog/

---

## Implementation

```astro
---
/**
 * About Page - Personal introduction and story
 */
import BaseLayout from "@/layouts/BaseLayout.astro";
import Header from "@/components/global/Header.astro";
import Footer from "@/components/global/Footer.astro";
import Breadcrumb from "@/components/ui/Breadcrumb.astro";
import Badge from "@/components/ui/Badge.astro";
import Card from "@/components/ui/Card.astro";
import GradientCTA from "@/components/ui/GradientCTA.astro";

const breadcrumbItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Giới thiệu" },
];

const skills = [
  { icon: "🤖", title: "AI Marketing", description: "Tối ưu hóa marketing với AI" },
  { icon: "⚡", title: "Automation", description: "Tự động hóa quy trình" },
  { icon: "✍️", title: "Content Strategy", description: "Xây dựng nội dung chất lượng" },
  { icon: "📊", title: "Analytics", description: "Phân tích và đo lường" },
];

const values = [
  { icon: "🎯", title: "Thực chiến", description: "Chia sẻ kinh nghiệm thực tế, không lý thuyết suông" },
  { icon: "✨", title: "Đơn giản", description: "Giải thích phức tạp thành dễ hiểu" },
  { icon: "❤️", title: "Tận tâm", description: "Luôn hỗ trợ khi bạn cần" },
];
---

<BaseLayout
  title="Giới thiệu | Bình Vương"
  description="Tìm hiểu về Bình Vương - chuyên gia AI Marketing và Automation với 6+ năm kinh nghiệm."
>
  <Header />
  <Breadcrumb items={breadcrumbItems} />

  <main class="min-h-screen bg-white dark:bg-charcoal">
    <!-- Hero Section -->
    <section class="py-16 lg:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <!-- Photo -->
          <div class="relative flex justify-center order-2 lg:order-1">
            <div class="absolute inset-0 bg-gradient-to-br from-bv-red/20 to-purple-500/20 rounded-full blur-3xl scale-75"></div>
            <div class="relative w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-white dark:border-charcoal-light shadow-2xl">
              <img src="/iconbinhvuong.png" alt="Bình Vương" class="w-full h-full object-cover" />
            </div>
            <!-- Floating Stats -->
            <div class="absolute -top-4 -right-4 lg:top-4 lg:-right-8 bg-white dark:bg-charcoal border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 shadow-lg">
              <div class="text-xl font-bold text-bv-red">6+</div>
              <div class="text-xs text-gray-500">Năm kinh nghiệm</div>
            </div>
            <div class="absolute -bottom-4 -left-4 lg:bottom-4 lg:-left-8 bg-white dark:bg-charcoal border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 shadow-lg">
              <div class="text-xl font-bold text-green-500">300+</div>
              <div class="text-xs text-gray-500">Doanh nghiệp</div>
            </div>
          </div>

          <!-- Content -->
          <div class="order-1 lg:order-2">
            <Badge color="red" class="mb-4">VỀ TÔI</Badge>
            <h1 class="text-3xl lg:text-4xl font-bold mb-6">Xin chào, tôi là Bình Vương</h1>
            <p class="text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
              Tôi từng làm agency marketing, ngày nào cũng ghi chép để làm việc tốt hơn. Rồi AI và automation đã thay đổi mọi thứ. Bây giờ tôi muốn chia sẻ những điều đó với bạn.
            </p>
            <ul class="space-y-3 mb-8">
              <li class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <svg class="w-5 h-5 text-bv-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                6+ năm kinh nghiệm Marketing
              </li>
              <li class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <svg class="w-5 h-5 text-bv-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Đã hỗ trợ 300+ doanh nghiệp
              </li>
              <li class="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                <svg class="w-5 h-5 text-bv-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                Founder ODigital Agency
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills Section -->
    <section class="py-16 lg:py-20 bg-gray-50 dark:bg-charcoal-light/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <Badge color="purple" class="mb-3">CHUYÊN MÔN</Badge>
          <h2 class="text-2xl lg:text-3xl font-bold">Lĩnh vực tôi tập trung</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <Card padding="lg" class="text-center">
              <div class="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                {skill.icon}
              </div>
              <h3 class="font-bold text-lg mb-2">{skill.title}</h3>
              <p class="text-sm text-gray-600 dark:text-gray-400">{skill.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="py-16 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <Badge color="green" class="mb-3">GIÁ TRỊ CỐT LÕI</Badge>
          <h2 class="text-2xl lg:text-3xl font-bold">Điều tôi luôn theo đuổi</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          {values.map((value) => (
            <div class="text-center">
              <div class="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl">
                {value.icon}
              </div>
              <h3 class="font-bold text-xl mb-3">{value.title}</h3>
              <p class="text-gray-600 dark:text-gray-400">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <GradientCTA
      title="Sẵn sàng bắt đầu?"
      description="Liên hệ ngay hoặc khám phá thêm nội dung hữu ích"
      primaryUrl="/lien-he/"
      primaryText="Liên hệ ngay"
      secondaryUrl="/blog/"
      secondaryText="Xem blog"
      gradient="red"
    />
  </main>

  <Footer />
</BaseLayout>
```

---

## Verification

```bash
npm run build
# Check /gioi-thieu/ route is generated
```
