export const origin = "https://nccg.ca";
/** Preview builds (VITE_STAGING=true) must never be indexed. */
export const staging = import.meta.env?.VITE_STAGING === "true";

type Page = { title: string; description: string; url: string };
const pages: Record<string, Page> = {
  "/": {
    title: "People and Operations Consulting for Construction | NCCG",
    description: "Nostra Cura Consulting Group supports people and businesses in construction. Choose People Consulting or Operations Consulting.",
    url: "/",
  },
  "/people": {
    title: "Construction Consulting for Individuals & Teams | NCCG",
    description: "Practical consulting for individuals and teams in construction. Explore personal development, leadership support and workbooks with Nostra Cura Consulting Group.",
    url: "/people/",
  },
  "/operations": {
    title: "Operations Consulting for Construction Businesses | NCCG",
    description: "Project management support, estimating support and operations support for construction businesses. Slow down, see clearly, operate better.",
    url: "/operations/",
  },
  "/liam": {
    title: "Liam Dillon — Founder & Consultant | NCCG",
    description: "Meet Liam Dillon, founder of Nostra Cura Consulting Group. Discover his journey from the trades to leadership and his approach to supporting people in construction.",
    url: "/liam/",
  },
  "/operations/liam": {
    title: "Liam Dillon — Operations Consulting | NCCG",
    description: "Liam Dillon leads Operations Consulting at Nostra Cura Consulting Group, supporting construction businesses with project management, estimating and operations.",
    url: "/operations/liam/",
  },
  "/privacy": {
    title: "Privacy Policy | NCCG",
    description: "How NCCG handles website enquiries, contact details and technical information, including the role of Netlify and Resend. Contact us about privacy.",
    url: "/privacy/",
  },
};
export const publicPaths = Object.keys(pages);

export function pageMetadata(path: string) {
  path = path.replace(/\/+$/, "") || "/";
  const page = pages[path];
  const robots = staging ? "noindex,nofollow" : page ? "index,follow,max-image-preview:large" : "noindex,follow";
  if (!page) return { title: "Page Not Found | NCCG", description: pages["/"].description, url: origin + path, robots };
  return { title: page.title, description: page.description, url: origin + page.url, robots };
}
export const organization = {
  "@context": "https://schema.org", "@type": "Organization",
  "@id": origin + "/#organization", name: "Nostra Cura Consulting Group Inc.",
  alternateName: "NCCG", url: origin, logo: origin + "/images/nccg-logo.webp",
  email: "info@nccg.ca", founder: { "@type": "Person", name: "Liam Dillon", url: origin + "/liam/", jobTitle: "Founder & Consultant" }
};

export function structuredData(path: string) {
 const page = pageMetadata(path);
 const person = { "@type": "Person", "@id": origin + "/liam#person", name: "Liam Dillon", jobTitle: "Founder & Consultant", url: origin + "/liam/", worksFor: { "@id": origin + "/#organization" } };
 const { "@context": context, ...company } = organization;
 const profile = page.url === origin + "/liam/" || page.url === origin + "/operations/liam/";
 return { "@context": context, "@graph": [company,
  { "@type": "WebSite", "@id": origin + "/#website", name: "Nostra Cura Consulting Group", url: origin, inLanguage: "en-CA", publisher: { "@id": origin + "/#organization" } },
  { "@type": profile ? "ProfilePage" : "WebPage", "@id": page.url + "#webpage", url: page.url, name: page.title, description: page.description, inLanguage: "en-CA", isPartOf: { "@id": origin + "/#website" }, ...(profile ? { mainEntity: person } : { about: { "@id": origin + "/#organization" } }) }
 ] };
}
