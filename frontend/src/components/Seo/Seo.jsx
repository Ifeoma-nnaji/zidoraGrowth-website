import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.zidoragrowth.com";
const DEFAULT_TITLE = "Zidora Growth | Digital Marketing, Websites & Business Growth";
const DEFAULT_DESCRIPTION =
  "Zidora Growth helps businesses attract customers and grow online with digital marketing, website design, UGC ad creative, sales and lead generation, and technology coaching.";

const pageMetadata = {
  "/": {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  "/about": {
    title: "About Zidora Growth | Digital Growth & Technology",
    description:
      "Learn about Zidora Growth and our approach to helping businesses grow through digital marketing, website design, creative production, and technology.",
  },
  "/contact": {
    title: "Contact Zidora Growth | Discuss Your Business Goals",
    description:
      "Talk to Zidora Growth about digital marketing, website design, UGC creative, sales and lead generation, or technology coaching for your business.",
  },
  "/blog": {
    title: "Insights & Guides | Zidora Growth",
    description:
      "Explore practical insights and guides from Zidora Growth on digital marketing, website development, technology, and growing a business online.",
  },
  "/services/digital-marketing": {
    title: "Digital Marketing & Paid Advertising | Zidora Growth",
    description:
      "Grow your business with strategic Google Ads, Meta Ads, TikTok Ads, LinkedIn Ads, campaign management, creative testing, and conversion tracking.",
  },
  "/services/sales-leads": {
    title: "Sales & Lead Generation Services | Zidora Growth",
    description:
      "Attract relevant prospects and convert more visitors into enquiries with lead generation, paid media, sales funnels, SEO, and conversion optimization.",
  },
  "/services/web-digital": {
    title: "Website Design & E-commerce Development | Zidora Growth",
    description:
      "Get a professional, responsive business website, website redesign, e-commerce store, or ongoing website support from Zidora Growth.",
  },
  "/services/ugc-creative": {
    title: "UGC Video Ads & Creative Production | Zidora Growth",
    description:
      "Create UGC-style video ads, product demos, short-form videos, advertising graphics, and campaign creative that connects with your audience.",
  },
  "/services/tech-coaching": {
    title: "Software Engineering & Tech Coaching | Zidora Growth",
    description:
      "Learn to code, build real-world software projects, develop a developer portfolio, and prepare for junior software engineering roles with practical coaching.",
  },
  "/services/digital-marketing/google-ads": {
    title: "Google Ads Management | Zidora Growth",
    description: "Reach people searching for your products and services with structured Google Ads strategy, campaign management, and performance optimization.",
  },
  "/services/digital-marketing/meta-ads": {
    title: "Facebook & Instagram Ads | Zidora Growth",
    description: "Reach relevant audiences on Facebook and Instagram with targeted advertising campaigns designed to build awareness, leads, and sales.",
  },
  "/services/digital-marketing/tiktok-ads": {
    title: "TikTok Advertising | Zidora Growth",
    description: "Connect with engaged audiences through short-form TikTok advertising campaigns built around your business goals.",
  },
  "/services/digital-marketing/linkedin-ads": {
    title: "LinkedIn Ads Management | Zidora Growth",
    description: "Reach relevant professionals and decision-makers with LinkedIn advertising campaigns for your B2B business.",
  },
  "/services/sales-leads/lead-generation": {
    title: "Lead Generation Services | Zidora Growth",
    description: "Attract relevant prospects, capture enquiries, and create more sales opportunities with a focused lead generation strategy.",
  },
  "/services/sales-leads/seo": {
    title: "Search Engine Optimization Services | Zidora Growth",
    description: "Improve your website's organic search visibility with keyword research, on-page SEO, useful content, and technical website improvements.",
  },
  "/services/web-digital/website-design": {
    title: "Business Website Design | Zidora Growth",
    description: "Build a professional, mobile-friendly business website that communicates your value and makes it easy for customers to contact you.",
  },
  "/services/web-digital/website-redesign": {
    title: "Website Redesign Services | Zidora Growth",
    description: "Refresh your existing website with improved design, structure, mobile usability, and clearer customer journeys.",
  },
  "/services/web-digital/ecommerce": {
    title: "E-commerce Website Design | Zidora Growth",
    description: "Create an online store with clear product categories and a straightforward shopping experience for your customers.",
  },
  "/services/ugc-creative/ugc-video-ads": {
    title: "UGC Video Ads | Zidora Growth",
    description: "Create relatable creator-style video ads that introduce products, explain benefits, and encourage customers to take action.",
  },
  "/services/tech-coaching/learn-to-code": {
    title: "Learn to Code | Software Engineering Coaching",
    description: "Build programming foundations with practical coding lessons, exercises, problem-solving, and guided learning from Zidora Growth.",
  },
  "/services/tech-coaching/real-world-projects": {
    title: "Real-World Software Projects | Tech Coaching",
    description: "Build practical software projects, learn development workflows, and turn coding knowledge into demonstrable experience.",
  },
  "/services/tech-coaching/portfolio": {
    title: "Developer Portfolio Coaching | Zidora Growth",
    description: "Create a focused software developer portfolio that presents your projects, technical skills, and experience clearly.",
  },
  "/services/tech-coaching/junior-career": {
    title: "Junior Software Developer Career Preparation | Zidora Growth",
    description: "Prepare for junior developer opportunities with practical guidance on your CV, portfolio, project walkthroughs, and technical interviews.",
  },
};

function titleFromPath(pathname) {
  const segment = pathname.split("/").filter(Boolean).pop() || "Home";
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] || {
      title: `${titleFromPath(pathname)} | Zidora Growth`,
      description: DEFAULT_DESCRIPTION,
    };
    const cleanPath = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
    const canonicalUrl = `${SITE_URL}${cleanPath || "/"}`;

    document.title = metadata.title;

    const setMeta = (attribute, key, content) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta("name", "description", metadata.description);
    setMeta("name", "robots", "index, follow, max-image-preview:large");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Zidora Growth");
    setMeta("property", "og:title", metadata.title);
    setMeta("property", "og:description", metadata.description);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", metadata.title);
    setMeta("name", "twitter:description", metadata.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Zidora Growth",
          url: `${SITE_URL}/`,
          description: DEFAULT_DESCRIPTION,
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "Zidora Growth",
          publisher: { "@id": `${SITE_URL}/#organization` },
          inLanguage: "en-GB",
        },
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: metadata.title,
          description: metadata.description,
          isPartOf: { "@id": `${SITE_URL}/#website` },
          inLanguage: "en-GB",
        },
      ],
    };

    let schema = document.getElementById("zidora-seo-schema");
    if (!schema) {
      schema = document.createElement("script");
      schema.id = "zidora-seo-schema";
      schema.type = "application/ld+json";
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(structuredData);
  }, [pathname]);

  return null;
};

export default Seo;
