import { config, fields, collection } from "@keystatic/core";

export default config({
  storage:
    process.env.NODE_ENV === "production"
      ? {
          kind: "github",
          repo: "vuongnguyenbinh/binhvuongvn",
        }
      : {
          kind: "local",
        },
  ui: {
    brand: {
      name: "Bình Vương CMS",
    },
  },
  collections: {
    // Blog Posts Collection - files in src/content/posts/{category}/{slug}.mdoc
    posts: collection({
      label: "Blog Posts",
      slugField: "title",
      path: "src/content/posts/*/**",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        excerpt: fields.text({ label: "Excerpt", multiline: true }),
        category: fields.select({
          label: "Category",
          options: [
            { label: "AI & Automation", value: "ai-automation" },
            { label: "Marketing", value: "marketing" },
            { label: "Content", value: "content" },
            { label: "Quản lý vận hành", value: "quan-ly-van-hanh" },
            { label: "Deep Work", value: "deepwork" },
            { label: "Reviews Sách", value: "reviews-sach" },
          ],
          defaultValue: "ai-automation",
        }),
        featuredImage: fields.text({ label: "Featured Image URL" }),
        publishDate: fields.date({ label: "Publish Date" }),
        updatedDate: fields.date({ label: "Updated Date" }),
        author: fields.text({ label: "Author", defaultValue: "Bình Vương" }),
        readingTime: fields.integer({ label: "Reading Time (minutes)" }),
        tags: fields.array(fields.text({ label: "Tag" }), {
          label: "Tags",
          itemLabel: (props) => props.value,
        }),
        relatedPosts: fields.array(fields.text({ label: "Post Slug" }), {
          label: "Related Posts",
          itemLabel: (props) => props.value,
        }),
        contentUpgrade: fields.object(
          {
            enabled: fields.checkbox({ label: "Enable Content Upgrade" }),
            title: fields.text({ label: "Title" }),
            downloadUrl: fields.text({ label: "Download URL" }),
          },
          { label: "Content Upgrade" },
        ),
        seo: fields.object(
          {
            metaTitle: fields.text({ label: "Meta Title" }),
            metaDescription: fields.text({
              label: "Meta Description",
              multiline: true,
            }),
            ogImage: fields.text({ label: "OG Image URL" }),
          },
          { label: "SEO" },
        ),
        content: fields.markdoc({
          label: "Content",
        }),
      },
    }),

    // Courses Collection
    courses: collection({
      label: "Courses",
      slugField: "title",
      path: "src/content/courses/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({ label: "Description", multiline: true }),
        price: fields.integer({ label: "Price" }),
        originalPrice: fields.integer({ label: "Original Price" }),
        currency: fields.text({ label: "Currency", defaultValue: "VND" }),
        featuredImage: fields.text({ label: "Featured Image URL" }),
        previewVideo: fields.text({ label: "Preview Video URL" }),
        curriculum: fields.array(
          fields.object({
            moduleTitle: fields.text({ label: "Module Title" }),
            lessons: fields.array(fields.text({ label: "Lesson" }), {
              label: "Lessons",
              itemLabel: (props) => props.value,
            }),
            duration: fields.text({ label: "Duration" }),
          }),
          {
            label: "Curriculum",
            itemLabel: (props) => props.fields.moduleTitle.value,
          },
        ),
        instructor: fields.object(
          {
            name: fields.text({ label: "Name" }),
            avatar: fields.text({ label: "Avatar URL" }),
            bio: fields.text({ label: "Bio", multiline: true }),
          },
          { label: "Instructor" },
        ),
        testimonials: fields.array(
          fields.object({
            name: fields.text({ label: "Name" }),
            avatar: fields.text({ label: "Avatar URL" }),
            quote: fields.text({ label: "Quote", multiline: true }),
            rating: fields.integer({ label: "Rating (1-5)" }),
          }),
          {
            label: "Testimonials",
            itemLabel: (props) => props.fields.name.value,
          },
        ),
        faq: fields.array(
          fields.object({
            question: fields.text({ label: "Question" }),
            answer: fields.text({ label: "Answer", multiline: true }),
          }),
          {
            label: "FAQ",
            itemLabel: (props) => props.fields.question.value,
          },
        ),
        features: fields.array(fields.text({ label: "Feature" }), {
          label: "Features",
          itemLabel: (props) => props.value,
        }),
        guarantee: fields.text({ label: "Guarantee" }),
        externalUrl: fields.text({ label: "External URL" }),
        content: fields.markdoc({
          label: "Content",
        }),
      },
    }),

    // Tools Collection
    tools: collection({
      label: "Tools",
      slugField: "title",
      path: "src/content/tools/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({ label: "Description", multiline: true }),
        type: fields.select({
          label: "Type",
          options: [
            { label: "Extensions", value: "extensions" },
            { label: "CRM", value: "crm" },
            { label: "SEO", value: "seo" },
            { label: "Productivity", value: "productivity" },
          ],
          defaultValue: "extensions",
        }),
        icon: fields.text({ label: "Icon (emoji or URL)" }),
        featuredImage: fields.text({ label: "Featured Image URL" }),
        screenshots: fields.array(fields.text({ label: "Screenshot URL" }), {
          label: "Screenshots",
          itemLabel: (props) => props.value,
        }),
        features: fields.array(fields.text({ label: "Feature" }), {
          label: "Features",
          itemLabel: (props) => props.value,
        }),
        pricing: fields.object(
          {
            isFree: fields.checkbox({ label: "Is Free" }),
            price: fields.text({ label: "Price" }),
          },
          { label: "Pricing" },
        ),
        demoUrl: fields.text({ label: "Demo URL" }),
        downloadUrl: fields.text({ label: "Download URL" }),
        chromeStoreUrl: fields.text({ label: "Chrome Store URL" }),
        installs: fields.text({ label: "Install Count" }),
        reviews: fields.array(
          fields.object({
            name: fields.text({ label: "Name" }),
            rating: fields.integer({ label: "Rating (1-5)" }),
            comment: fields.text({ label: "Comment", multiline: true }),
          }),
          {
            label: "Reviews",
            itemLabel: (props) => props.fields.name.value,
          },
        ),
        relatedPosts: fields.array(fields.text({ label: "Post Slug" }), {
          label: "Related Posts",
          itemLabel: (props) => props.value,
        }),
        content: fields.markdoc({
          label: "Content",
        }),
      },
    }),

    // Case Studies Collection
    caseStudies: collection({
      label: "Case Studies",
      slugField: "title",
      path: "src/content/case-studies/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        client: fields.text({ label: "Client Name" }),
        clientLogo: fields.text({ label: "Client Logo URL" }),
        industry: fields.select({
          label: "Industry",
          options: [
            { label: "Healthcare", value: "healthcare" },
            { label: "Education", value: "education" },
            { label: "SME", value: "sme" },
            { label: "Real Estate", value: "real-estate" },
            { label: "Other", value: "other" },
          ],
          defaultValue: "other",
        }),
        featuredImage: fields.text({ label: "Featured Image URL" }),
        challenge: fields.text({ label: "Challenge", multiline: true }),
        solution: fields.text({ label: "Solution", multiline: true }),
        results: fields.array(
          fields.object({
            metric: fields.text({ label: "Metric" }),
            before: fields.text({ label: "Before" }),
            after: fields.text({ label: "After" }),
            change: fields.text({ label: "Change (%)" }),
          }),
          {
            label: "Results",
            itemLabel: (props) => props.fields.metric.value,
          },
        ),
        testimonial: fields.object(
          {
            quote: fields.text({ label: "Quote", multiline: true }),
            name: fields.text({ label: "Name" }),
            title: fields.text({ label: "Title" }),
            avatar: fields.text({ label: "Avatar URL" }),
          },
          { label: "Testimonial" },
        ),
        timeline: fields.text({ label: "Timeline" }),
        services: fields.array(fields.text({ label: "Service" }), {
          label: "Services",
          itemLabel: (props) => props.value,
        }),
        content: fields.markdoc({
          label: "Content",
        }),
      },
    }),

    // Content Hubs Collection
    hubs: collection({
      label: "Content Hubs",
      slugField: "title",
      path: "src/content/hubs/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({ label: "Description", multiline: true }),
        icon: fields.text({ label: "Icon (emoji or URL)" }),
        featuredImage: fields.text({ label: "Featured Image URL" }),
        chapters: fields.array(
          fields.object({
            title: fields.text({ label: "Chapter Title" }),
            slug: fields.text({ label: "Chapter Slug" }),
            duration: fields.text({ label: "Duration" }),
            excerpt: fields.text({ label: "Excerpt", multiline: true }),
          }),
          {
            label: "Chapters",
            itemLabel: (props) => props.fields.title.value,
          },
        ),
        totalReadingTime: fields.text({ label: "Total Reading Time" }),
        leadMagnet: fields.object(
          {
            title: fields.text({ label: "Title" }),
            description: fields.text({ label: "Description", multiline: true }),
            downloadUrl: fields.text({ label: "Download URL" }),
          },
          { label: "Lead Magnet" },
        ),
        relatedHubs: fields.array(fields.text({ label: "Hub Slug" }), {
          label: "Related Hubs",
          itemLabel: (props) => props.value,
        }),
        content: fields.markdoc({
          label: "Content",
        }),
      },
    }),
  },
});
