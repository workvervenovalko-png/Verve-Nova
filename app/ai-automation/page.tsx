import { Metadata } from "next";
import { ServiceTemplate } from "@/components/service-template";

export const metadata: Metadata = {
  title: "AI Development Company & Agentic AI Agency in Noida & Delhi NCR | Verve Nova",
  description: "Premier AI development company and agentic AI automation agency in Noida & Delhi NCR. Custom generative AI, AI chatbots, LLM fine-tuning, autonomous agents, and predictive machine learning systems.",
  keywords: [
    "AI Development Company",
    "Artificial Intelligence Development Services",
    "AI Automation Agency",
    "Agentic AI Development Company",
    "Agentic AI Development Agency",
    "AI Chatbot Development Company",
    "Machine Learning Development Company",
    "Data Science Consulting Company",
    "AI Integration Services",
    "Generative AI Development Company",
    "Hire an AI development agency",
    "AI Development Company in Delhi NCR",
    "AI Chatbot Development",
    "Autonomous Agents"
  ],
  alternates: {
    canonical: "https://vervenovatech.com/ai-automation",
  },
  openGraph: {
    title: "AI Development Company & Agentic AI Agency | Verve Nova Technologies",
    description: "Automating enterprise decisions and building custom AI agents, chatbots, and generative models.",
    url: "https://vervenovatech.com/ai-automation",
    siteName: "Verve Nova Technologies",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "AI Automation - Verve Nova Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Development Company & Agentic AI Agency | Verve Nova",
    description: "Bespoke generative AI models, intelligent chatbots, and workflow automations.",
    creator: "@vervenova",
  },
};

export default function AIAutomationPage() {
  return (
    <ServiceTemplate 
      title="AI & Intelligent Systems"
      subtitle="Automating Decisions. Enhancing Intelligence."
      overview="We integrate advanced artificial intelligence into business systems to enable automation, predictive insights, and intelligent decision-making. Our solutions are designed to optimize operations and drive measurable efficiency."
      deliverableLabel="What We Build"
      deliverables={[
        {
          title: "Intelligent Chatbots",
          description: "Smart assistants that handle customer queries 24/7 so your team doesn't have to."
        },
        {
          title: "Automated Workflows",
          description: "Software that handles repetitive tasks automatically, saving you hours of manual work."
        },
        {
          title: "Predictive Insights",
          description: "Tools that look at your data to predict future trends and help you make better decisions."
        }
      ]}
      capabilities={[
        "Machine Learning Integration",
        "Natural Language Processing",
        "Predictive Modeling",
        "Automated Decision Engines"
      ]}
      ctaText="Bring Intelligence to Your Business"
    />
  );
}
