export interface Project {
  id: string;
  title: string;
  description: string;
  tools: string[];
  results: string[];
}

export const projects: Project[] = [
  {
    id: "video-automation",
    title: "AI Video Pipeline",
    description: "Automated video creation and distribution system generating 50+ videos per week with AI avatars.",
    tools: ["HeyGen", "OpenAI", "Make"],
    results: ["15x content output", "80% cost reduction"],
  },
  {
    id: "crm-sync",
    title: "CRM Data Sync Engine",
    description: "Real-time bi-directional sync between Airtable CRM and 5 external platforms.",
    tools: ["Airtable", "Zapier", "REST APIs"],
    results: ["99.9% accuracy", "Zero manual entry"],
  },
  {
    id: "ecommerce-ops",
    title: "E-Commerce Ops Automation",
    description: "End-to-end order processing, inventory updates, and shipping label generation.",
    tools: ["Shopify", "Webhooks", "Slack"],
    results: ["3hr → 5min processing", "Near-zero errors"],
  },
  {
    id: "email-sequences",
    title: "Smart Email Sequences",
    description: "Event-driven email campaigns with personalized content and dynamic segmentation.",
    tools: ["OpenAI", "Zapier", "Google Workspace"],
    results: ["42% open rate", "3x conversions"],
  },
];
