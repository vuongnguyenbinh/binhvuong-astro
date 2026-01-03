# Phase 3: Contact Page

## Overview

Build `/lien-he/` (Contact) page with form, contact info, and FAQ.

---

## File: `src/pages/lien-he.astro`

## Page Structure

### Layout: 12-column grid (7+5)

### Left Column (Form - lg:col-span-7)

1. **Section Header**
   - Badge: "LIÊN HỆ"
   - Title: "Liên hệ với tôi"
   - Description

2. **Contact Form** (Alpine.js)
   - Họ và tên (required)
   - Email (required)
   - Số điện thoại (optional)
   - Chủ đề (select dropdown)
   - Nội dung (textarea, required)
   - Submit button

3. **Form States**
   - Default
   - Submitting (loading)
   - Success
   - Error

### Right Column (Sidebar - lg:col-span-5)

1. **Contact Info Card** (sticky)
   - Zalo: 0963738833
   - Email: contact@binhvuong.com
   - Location: TP.HCM, Vietnam

2. **Social Links**

3. **FAQ Section**
   - 3-4 common questions

---

## Implementation

```astro
---
/**
 * Contact Page - Contact form and information
 */
import BaseLayout from "@/layouts/BaseLayout.astro";
import Header from "@/components/global/Header.astro";
import Footer from "@/components/global/Footer.astro";
import Breadcrumb from "@/components/ui/Breadcrumb.astro";
import Badge from "@/components/ui/Badge.astro";
import Card from "@/components/ui/Card.astro";
import Input from "@/components/ui/Input.astro";
import Textarea from "@/components/ui/Textarea.astro";
import Button from "@/components/ui/Button.astro";

const breadcrumbItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Liên hệ" },
];

const subjects = [
  "Tư vấn chung",
  "Hợp tác kinh doanh",
  "Đặt khóa học",
  "Hỗ trợ kỹ thuật",
  "Khác",
];

const faqs = [
  {
    question: "Thời gian phản hồi là bao lâu?",
    answer: "Tôi thường phản hồi trong vòng 24 giờ làm việc. Với các vấn đề khẩn cấp, bạn có thể liên hệ qua Zalo để được hỗ trợ nhanh hơn.",
  },
  {
    question: "Có thể đặt lịch tư vấn trực tiếp không?",
    answer: "Có, bạn có thể đặt lịch tư vấn 1-1 qua Zalo. Buổi tư vấn đầu tiên miễn phí 30 phút.",
  },
  {
    question: "Chi phí dịch vụ như thế nào?",
    answer: "Tùy thuộc vào quy mô và yêu cầu cụ thể. Vui lòng mô tả nhu cầu của bạn qua form và tôi sẽ báo giá chi tiết.",
  },
];
---

<BaseLayout
  title="Liên hệ | Bình Vương"
  description="Liên hệ với Bình Vương để được tư vấn về AI Marketing và Automation."
>
  <Header />
  <Breadcrumb items={breadcrumbItems} />

  <main class="min-h-screen bg-white dark:bg-charcoal">
    <section class="py-12 lg:py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-12 gap-12 items-start">
          <!-- Form Column -->
          <div class="lg:col-span-7">
            <Badge color="red" class="mb-4">LIÊN HỆ</Badge>
            <h1 class="text-3xl lg:text-4xl font-bold mb-4">Liên hệ với tôi</h1>
            <p class="text-lg text-gray-600 dark:text-gray-400 mb-8">
              Có câu hỏi hoặc muốn hợp tác? Gửi tin nhắn và tôi sẽ phản hồi sớm nhất có thể.
            </p>

            <!-- Contact Form -->
            <form
              x-data="{
                loading: false,
                success: false,
                error: false,
                async submit(e) {
                  this.loading = true;
                  this.error = false;
                  try {
                    const formData = new FormData(e.target);
                    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
                      method: 'POST',
                      body: formData,
                      headers: { 'Accept': 'application/json' }
                    });
                    if (response.ok) {
                      this.success = true;
                      e.target.reset();
                    } else {
                      this.error = true;
                    }
                  } catch (err) {
                    this.error = true;
                  }
                  this.loading = false;
                }
              }"
              @submit.prevent="submit($event)"
              class="space-y-6"
            >
              <!-- Success Message -->
              <div x-show="success" x-transition class="p-4 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 rounded-xl">
                <div class="flex items-center gap-3">
                  <svg class="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <p class="text-green-700 dark:text-green-400 font-medium">
                    Cảm ơn bạn! Tôi sẽ phản hồi sớm nhất có thể.
                  </p>
                </div>
              </div>

              <!-- Error Message -->
              <div x-show="error" x-transition class="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl">
                <div class="flex items-center gap-3">
                  <svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <p class="text-red-700 dark:text-red-400 font-medium">
                    Có lỗi xảy ra. Vui lòng thử lại hoặc liên hệ qua Zalo.
                  </p>
                </div>
              </div>

              <div x-show="!success">
                <div class="grid sm:grid-cols-2 gap-6">
                  <Input
                    name="name"
                    label="Họ và tên"
                    placeholder="Nhập họ và tên"
                    required
                  />
                  <Input
                    type="email"
                    name="email"
                    label="Email"
                    placeholder="email@example.com"
                    required
                  />
                </div>

                <div class="grid sm:grid-cols-2 gap-6 mt-6">
                  <Input
                    type="tel"
                    name="phone"
                    label="Số điện thoại"
                    placeholder="0xxx xxx xxx"
                  />
                  <div>
                    <label for="subject" class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Chủ đề
                    </label>
                    <select
                      name="subject"
                      id="subject"
                      class="w-full px-4 py-3.5 bg-white dark:bg-white/5 border border-gray-300 dark:border-white/10 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:border-bv-red focus:ring-2 focus:ring-bv-red/20 transition-all"
                    >
                      {subjects.map((subject) => (
                        <option value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div class="mt-6">
                  <Textarea
                    name="message"
                    label="Nội dung"
                    placeholder="Mô tả chi tiết nhu cầu của bạn..."
                    rows={5}
                    required
                  />
                </div>

                <div class="mt-8">
                  <Button type="submit" size="lg" class="w-full sm:w-auto" :disabled="loading">
                    <span x-show="!loading">Gửi tin nhắn</span>
                    <span x-show="loading" class="flex items-center gap-2">
                      <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Đang gửi...
                    </span>
                  </Button>
                </div>
              </div>
            </form>
          </div>

          <!-- Sidebar -->
          <div class="lg:col-span-5">
            <div class="sticky top-24 space-y-6">
              <!-- Contact Info Card -->
              <Card padding="lg">
                <h3 class="font-bold text-lg mb-6">Thông tin liên hệ</h3>
                <div class="space-y-4">
                  <a href="https://zalo.me/0963738833" target="_blank" class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <div class="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center">
                      <svg class="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm text-gray-500">Zalo</div>
                      <div class="font-semibold">0963 738 833</div>
                    </div>
                  </a>
                  <a href="mailto:contact@binhvuong.com" class="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                    <div class="w-12 h-12 bg-bv-red/10 rounded-xl flex items-center justify-center">
                      <svg class="w-6 h-6 text-bv-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm text-gray-500">Email</div>
                      <div class="font-semibold">contact@binhvuong.com</div>
                    </div>
                  </a>
                  <div class="flex items-center gap-4 p-3">
                    <div class="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center">
                      <svg class="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div class="text-sm text-gray-500">Địa điểm</div>
                      <div class="font-semibold">TP. Hồ Chí Minh, Việt Nam</div>
                    </div>
                  </div>
                </div>
              </Card>

              <!-- FAQ -->
              <Card padding="lg">
                <h3 class="font-bold text-lg mb-6">Câu hỏi thường gặp</h3>
                <div class="space-y-4" x-data="{ active: null }">
                  {faqs.map((faq, index) => (
                    <div class="border-b border-gray-100 dark:border-white/5 last:border-0 pb-4 last:pb-0">
                      <button
                        @click={`active = active === ${index} ? null : ${index}`}
                        class="flex items-center justify-between w-full text-left font-medium hover:text-bv-red transition-colors"
                      >
                        <span class="text-sm">{faq.question}</span>
                        <svg
                          class="w-4 h-4 text-gray-400 flex-shrink-0 transition-transform"
                          :class={`{'rotate-180': active === ${index}}`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      <div
                        x-show={`active === ${index}`}
                        x-transition
                        class="mt-3 text-sm text-gray-600 dark:text-gray-400"
                      >
                        {faq.answer}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <Footer />
</BaseLayout>
```

---

## Form Handler Options

### Option 1: Formspree (Recommended for MVP)

- Free tier: 50 submissions/month
- Replace `YOUR_FORM_ID` with actual ID
- No backend required

### Option 2: Cloudflare Pages Functions

- Create `/functions/api/contact.ts`
- Send email via Resend or Mailgun

---

## Verification

```bash
npm run build
# Check /lien-he/ route is generated
# Test form submission
```
