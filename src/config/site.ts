export const siteConfig = {
  name: "Valueforth",
  tagline: "Move your business forward.",
  pillars: ["Finance", "Technology", "Growth"] as const,
  description:
    "Valueforth is a forward-thinking financial advisory and technology consulting firm that helps businesses improve financial performance, streamline operations, implement technology, and achieve sustainable growth.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://valueforth.geri.io",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@valueforth.geri.io",
  location: "United States · Serving Growth-Minded Businesses Nationwide",

  // Third-party zero-backend integrations (swap via env vars or directly here)
  booking: {
    provider: "Cal.com" as const,
    /**
     * Set NEXT_PUBLIC_CAL_URL (e.g. "https://cal.com/valueforth/consultation")
     * or replace the empty string below once your Cal.com or Calendly link is live.
     */
    url: process.env.NEXT_PUBLIC_CAL_URL || "",
    embedEnabled: Boolean(process.env.NEXT_PUBLIC_CAL_URL),
    fallbackCalExample: "https://cal.com/valueforth/consultation",
    sessionTitle: "30-Minute Executive Discovery Call",
    sessionDetails: [
      "Review your current financial stack, reporting cadence, and bottlenecks",
      "Identify high-leverage opportunities across advisory, ERP, and AI automation",
      "Leave with a clear, no-obligation outline of next steps and engagement options",
    ],
  },

  contactForm: {
    provider: "Web3Forms" as const,
    /**
     * Free key from https://web3forms.com — set NEXT_PUBLIC_WEB3FORMS_KEY
     * or paste your public access key below.
     */
    accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
    endpoint: "https://api.web3forms.com/submit",
  },

  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },

  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
