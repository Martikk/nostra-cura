import { workbooks } from "./content/workbooks";
export const origin = "https://nccg.ca";
/** Preview builds (VITE_STAGING=true) must never be indexed. */
export const staging = import.meta.env?.VITE_STAGING === "true";

type Page = { title: string; description: string; url: string };
const pages: Record<string, Page> = {
  "/": {
    title: "Construction Consulting for People & Operations | NCCG",
    description: "Nostra Cura Consulting Group helps construction teams develop leaders, support their people and improve estimating, project management and operations.",
    url: "/",
  },
  "/people": {
    title: "People Consulting for Construction Teams and Individuals | NCCG",
    description: "Practical consulting for individuals and teams in construction. Explore personal development, leadership support and workbooks with Nostra Cura Consulting Group.",
    url: "/people/",
  },
  "/operations": {
    title: "Operations Consulting for Construction Businesses | NCCG",
    description: "Get practical help with estimating, project management and day-to-day operations for your construction business from Nostra Cura Consulting Group.",
    url: "/operations/",
  },
  "/liam": {
    title: "Liam Dillon — Founder & Consultant | NCCG",
    description: "Meet Liam Dillon, founder of Nostra Cura Consulting Group. Discover his journey from the trades to leadership and his approach to supporting people in construction.",
    url: "/liam/",
  },
  "/workbooks": {
    title: "Personal Development and Management Workbooks | NCCG",
    description: "Explore The Purpose Plan for individuals and both phases of The People Plan for managers. Each NCCG workbook guides you through eight practical sessions.",
    url: "/workbooks/",
  },
  "/privacy": {
    title: "Privacy Policy | NCCG",
    description: "Learn how Nostra Cura Consulting Group uses and protects the information you share through this website and how to contact us about your privacy.",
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
  alternateName: "NCCG", description: pages["/"].description, url: origin + "/", logo: origin + "/icons/nccg-gold-512.png",
  email: "info@nccg.ca", founder: { "@type": "Person", "@id": origin + "/liam/#person", name: "Liam Dillon", url: origin + "/liam/", jobTitle: "Founder & Consultant" }
};

export function structuredData(path: string) {
 const page = pageMetadata(path);
 const person = { "@type": "Person", "@id": origin + "/liam/#person", name: "Liam Dillon", jobTitle: "Founder & Consultant", url: origin + "/liam/", worksFor: { "@id": origin + "/#organization" } };
 const { "@context": context, ...company } = organization;
 const profile = page.url === origin + "/liam/";
 const service = page.url === origin + "/people/" ? "People Consulting" : page.url === origin + "/operations/" ? "Operations Consulting" : null;
 const collection = page.url === origin + "/workbooks/" ? {
   "@type": "ItemList", name: "The NCCG Workbooks",
   itemListElement: workbooks.map((book, index) => ({
     "@type": "ListItem", position: index + 1,
     item: { "@type": "CreativeWork", url: page.url + "#" + book.key,
       name: [book.title, book.phase].filter(Boolean).join(" – "),
       description: book.lead, inLanguage: "en-CA" }
   }))
 } : null;
 const entity = collection ?? (service ? { "@type": "Service", name: service, serviceType: service, provider: { "@id": company["@id"] }, url: page.url, description: page.description } : null);
 return { "@context": context, "@graph": [company,
  { "@type": "WebSite", "@id": origin + "/#website", name: "Nostra Cura Consulting Group", alternateName: "NCCG", url: origin + "/", inLanguage: "en-CA", publisher: { "@id": origin + "/#organization" } },
  { "@type": profile ? "ProfilePage" : page.url === origin + "/workbooks/" ? "CollectionPage" : "WebPage", "@id": page.url + "#webpage", url: page.url, name: page.title, description: page.description, inLanguage: "en-CA", isPartOf: { "@id": origin + "/#website" }, ...(entity ? { mainEntity: entity } : profile ? { mainEntity: person } : { about: { "@id": origin + "/#organization" } }) }
 ] };
}
