import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import Blog from "@/models/Blog";

export interface AutoBlogTopic {
  topic: string;
  primaryTag: string;
  targetKeywords: string[];
}

export const SEO_TOPIC_BANK: AutoBlogTopic[] = [
  {
    topic: "How to Choose the Best Software Development Company in Noida & Delhi NCR for Your Startup",
    primaryTag: "Software Engineering",
    targetKeywords: [
      "Software Development Company in Noida",
      "Software Development Company in Delhi NCR",
      "Custom Software Development",
      "Hire Software Developers India",
    ],
  },
  {
    topic: "Agentic AI Workflows for Enterprises: Automating Operations Beyond Simple Chatbots",
    primaryTag: "Agentic AI",
    targetKeywords: [
      "Agentic AI Development Company",
      "AI Automation Agency",
      "Enterprise AI Workflows",
      "LLM Integration Services",
    ],
  },
  {
    topic: "Next.js vs React SPA in 2026: Why Server-First Architecture Wins SEO and Conversion",
    primaryTag: "Web Architecture",
    targetKeywords: [
      "Next.js Development Company",
      "SEO Friendly Web Apps",
      "Core Web Vitals Optimization",
      "React JS Development",
    ],
  },
  {
    topic: "Flutter vs React Native for Business Mobile Apps: Cost, Speed & Play Store Scale",
    primaryTag: "Mobile Apps",
    targetKeywords: [
      "Flutter App Development Company",
      "React Native Development",
      "Mobile App Development Noida",
      "Cross Platform App Cost",
    ],
  },
  {
    topic: "Custom CRM & ERP vs Off-the-Shelf SaaS: When Should Growing Businesses Build Their Own?",
    primaryTag: "Enterprise ERP",
    targetKeywords: [
      "Custom CRM Development",
      "Enterprise ERP Solutions",
      "Business Process Automation",
      "Verve CRM",
    ],
  },
  {
    topic: "AWS & GCP Cloud FinOps: How Startups Cut Cloud Infrastructure Bills by 40% Without Downtime",
    primaryTag: "Cloud & DevOps",
    targetKeywords: [
      "AWS Cloud Consulting India",
      "Cloud Cost Optimization",
      "Kubernetes DevOps Services",
      "CI/CD Pipeline Architecture",
    ],
  },
  {
    topic: "VAPT & Zero-Trust Security Checklist Before Launching Your FinTech or SaaS Product",
    primaryTag: "Cybersecurity",
    targetKeywords: [
      "VAPT Security Audit India",
      "Zero Trust SecOps",
      "SaaS Application Security",
      "Cybersecurity Consulting Noida",
    ],
  },
  {
    topic: "Building High-Converting D2C E-Commerce Storefronts: Lessons from Slow-Fashion Boutiques",
    primaryTag: "E-Commerce",
    targetKeywords: [
      "Custom E-Commerce Development",
      "D2C Storefront Optimization",
      "Fast Checkout UX",
      "Next.js E-Commerce India",
    ],
  },
  {
    topic: "Custom Software & Website Development Cost in Noida & Delhi NCR (2026 Pricing Breakdown)",
    primaryTag: "Software Engineering",
    targetKeywords: [
      "Website Development Cost in Noida",
      "Software Development Company in Noida",
      "Custom Software Cost India",
      "Delhi NCR IT Company",
    ],
  },
  {
    topic: "How Delhi NCR Businesses Use Agentic AI & WhatsApp Automation to Cut Support Costs by 60%",
    primaryTag: "Agentic AI",
    targetKeywords: [
      "AI Automation Agency Delhi NCR",
      "WhatsApp AI Chatbot Noida",
      "Agentic AI Workflows India",
    ],
  },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export async function generateAndPublishAutoBlog(customTopic?: string) {
  const groqApiKey = process.env.GROQ_API_KEY;
  if (!groqApiKey) {
    throw new Error(
      "GROQ_API_KEY is not configured in environment variables (.env.local / Vercel)."
    );
  }

  await connectDB();

  // Pick a topic not yet published
  const existingBlogs = await Blog.find({}, "slug title").lean();
  const existingSlugs = new Set(existingBlogs.map((b: any) => b.slug));

  let selectedTopic: AutoBlogTopic;
  let isDynamicDiscovery = false;
  if (customTopic && customTopic.trim().length > 5) {
    selectedTopic = {
      topic: customTopic.trim(),
      primaryTag: "Engineering",
      targetKeywords: [
        "Software Development Company",
        "Verve Nova Technologies",
        "Custom Software Engineering",
      ],
    };
  } else {
    const unused = SEO_TOPIC_BANK.find((t) => {
      const candidateSlug = slugify(t.topic);
      return !existingSlugs.has(candidateSlug);
    });
    if (unused) {
      selectedTopic = unused;
    } else {
      isDynamicDiscovery = true;
      selectedTopic = {
        topic: "Latest 2026 software, AI automation, mobile app, or SaaS comparison or buyer guide for businesses",
        primaryTag: "Software Engineering",
        targetKeywords: [
          "Software Development Company in Noida",
          "Agentic AI Solutions",
          "Custom Software Development",
          "Verve Nova Technologies",
        ],
      };
    }
  }

  const existingTitlesList = existingBlogs
    .map((b: any) => b.title)
    .slice(0, 25)
    .join(" | ");

  const systemPrompt = `You are the Principal Technical Architect & SEO Strategist at Verve Nova Technologies (vervenovatech.com), an MSME-registered software development, mobile app, cloud, D2C e-commerce, and Agentic AI company in Noida & Delhi NCR, India.
Write authoritative, buyer-intent SEO articles modeled on high-converting comparison & guide posts (clear structure, key differences, Markdown comparison table, real-world business use cases, cost/ROI insights, FAQs, and CTA). Return ONLY valid JSON—no markdown fences.`;

  const userPrompt = `${
    isDynamicDiscovery
      ? `First invent a fresh, high-intent 2026 commercial SEO topic connected to Verve Nova Technologies' business (Custom Web/Mobile Apps, Agentic AI, SaaS ERP/CRM, Cloud FinOps, Cybersecurity, or D2C E-Commerce) that is COMPLETELY DIFFERENT from these already-published titles: [${existingTitlesList}].`
      : `Write a comprehensive, high-ranking commercial SEO blog post on:\nTopic: "${selectedTopic.topic}"`
  }
Primary Category Tag: "${selectedTopic.primaryTag}"
Target SEO Keywords to weave naturally: ${selectedTopic.targetKeywords.join(", ")}

Follow this exact high-converting editorial structure inside "content" (Markdown):
1. Compelling Introduction (start directly with ## Introduction — NEVER use single # H1 inside content) + **Key Takeaways** bullet list (use "- " for bullets, never "*" for bullets or footnotes)
2. Deep-dive ## sections explaining the core concepts / technologies
3. A clear **Markdown Comparison Table** (\`| Criteria | Option A | Option B |\`) comparing options, cost, speed, or ROI
4. ## Real-World Business Applications & ROI (how startups & enterprises benefit)
5. ## How to Choose the Right Solution for Your Business
6. ## Frequently Asked Questions (FAQs) (4-5 concise Q&As using ### for each question)
7. ## Conclusion & Next Steps (natural CTA inviting readers to book a consultation at vervenovatech.com/contact)

Return ONLY a JSON object with these exact keys:
{
  "title": "Compelling SEO title (55-72 chars, e.g. X vs Y: Key Differences, Cost & Benefits)",
  "slug": "clean-url-slug-with-hyphens",
  "excerpt": "High-CTR meta description (140-160 chars)",
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "content": "Full Markdown article (1100-1500 words) following the exact 7-part structure above."
}`;

  // Dynamically select best available chat model on this Groq account
  let selectedModel = "llama-3.1-8b-instant";
  try {
    const modelsRes = await fetch("https://api.groq.com/openai/v1/models", {
      headers: { Authorization: `Bearer ${groqApiKey}` },
    });
    if (modelsRes.ok) {
      const modelsJson = await modelsRes.json();
      const availableIds: string[] = (modelsJson?.data || [])
        .map((m: any) => String(m.id))
        .filter(
          (id: string) =>
            !id.includes("whisper") &&
            !id.includes("tts") &&
            !id.includes("guard") &&
            !id.includes("safeguard")
        );
      const preferredOrder = [
        "llama-3.3-70b-versatile",
        "openai/gpt-oss-120b",
        "meta-llama/llama-4-maverick-17b-128e-instruct",
        "meta-llama/llama-4-scout-17b-16e-instruct",
        "qwen/qwen3-32b",
        "llama-3.1-8b-instant",
        "openai/gpt-oss-20b",
      ];
      const match = preferredOrder.find((p) => availableIds.includes(p));
      if (match) {
        selectedModel = match;
      } else if (availableIds.length > 0) {
        selectedModel = availableIds[0];
      }
    }
  } catch {
    // Fallback to llama-3.1-8b-instant
  }

  const groqRes = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${groqApiKey}`,
      },
      body: JSON.stringify({
        model: selectedModel,
        temperature: 0.65,
        max_tokens: 3200,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    }
  );

  if (!groqRes.ok) {
    const errText = await groqRes.text();
    throw new Error(`Groq API error (${groqRes.status}): ${errText}`);
  }

  const groqJson = await groqRes.json();
  const rawContent = groqJson?.choices?.[0]?.message?.content;
  if (!rawContent) {
    throw new Error("Groq API returned empty content.");
  }

  const parsed = JSON.parse(rawContent);
  const title = String(parsed.title || selectedTopic.topic).trim();
  let slug = slugify(parsed.slug || title);

  // Ensure slug uniqueness if topic was reused
  if (existingSlugs.has(slug)) {
    slug = `${slug}-${Date.now().toString().slice(-4)}`;
  }

  const tags: string[] =
    Array.isArray(parsed.tags) && parsed.tags.length > 0
      ? parsed.tags.slice(0, 6).map(String)
      : [selectedTopic.primaryTag, "Verve Nova", "Software Engineering"];

  const primaryTag = tags[0] || selectedTopic.primaryTag;
  const coverImage = `/api/blog/thumbnail?title=${encodeURIComponent(
    title
  )}&tag=${encodeURIComponent(primaryTag)}`;

  const created = await Blog.create({
    title,
    slug,
    excerpt: String(
      parsed.excerpt ||
        `${title} — Technical insights and architecture guide by Verve Nova Technologies.`
    ).slice(0, 220),
    content: String(parsed.content || ""),
    author: "Verve Nova Engineering Team",
    coverImage,
    tags,
  });

  // Immediately revalidate Blog archive, new Blog page, and Sitemap
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/sitemap.xml");

  return {
    id: created._id.toString(),
    title: created.title,
    slug: created.slug,
    coverImage: created.coverImage,
    tags: created.tags,
    url: `https://vervenovatech.com/blog/${created.slug}`,
  };
}
