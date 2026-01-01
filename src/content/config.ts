import { defineCollection, z } from "astro:content";

// Blog Posts Collection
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
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default("Bình Vương"),
    readingTime: z.number(),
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

// Courses Collection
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
    externalUrl: z.string(),
  }),
});

// Tools Collection
const tools = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    type: z.enum(["extensions", "crm", "seo", "productivity"]),
    icon: z.string(),
    featuredImage: z.string(),
    screenshots: z.array(z.string()).optional(),
    features: z.array(z.string()),
    pricing: z.object({
      isFree: z.boolean(),
      price: z.string().optional(),
    }),
    demoUrl: z.string().optional(),
    downloadUrl: z.string().optional(),
    chromeStoreUrl: z.string().optional(),
    installs: z.string().optional(),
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

// Case Studies Collection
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
        change: z.string(),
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
    timeline: z.string(),
    services: z.array(z.string()),
  }),
});

// Content Hubs Collection
const hubs = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    icon: z.string(),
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

export const collections = {
  posts,
  courses,
  tools,
  "case-studies": caseStudies,
  hubs,
};
