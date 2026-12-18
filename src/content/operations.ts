import type { CarouselSlide } from "../components/SectionCarousel";

export const operationsImages = {
  landing: "/images/operations/landing.webp",
  hero: "/images/operations/hero.webp",
  heroMobile: "/images/operations/hero-mobile.webp",
  about: "/images/operations/about.webp",
  services: "/images/operations/services.webp",
  team: "/images/operations/team.webp",
  work: "/images/operations/work.webp",
  contact: "/images/operations/contact.webp",
};

export const operationsAbout: CarouselSlide[] = [
  {
    title: "Our Vision",
    lead: "Better communities built by people in construction.",
    text: "We believe that strong, well-managed construction businesses play an important role in building better communities. When businesses have the resources, systems and support they need to operate effectively, they are better positioned to provide stable employment, deliver quality work and create opportunities for others. Our vision is to contribute to a stronger construction industry that positively impacts the communities in which we live and work.",
  },
  {
    title: "Our Mission",
    lead: "Helping construction businesses navigate operational demands and responsibilities with confidence.",
    text: "Operating a construction business comes with a wide range of demands, responsibilities and challenges. We believe businesses should have access to experienced professional support without the financial commitment of expanding their permanent workforce. Our mission is to provide practical and flexible support that helps businesses manage their workloads, make informed decisions and develop the capacity to operate effectively and grow with confidence.",
  },
  {
    title: "What We Do",
    lead: "Flexible professional support for construction businesses.",
    text: "We provide professional consulting services through three core areas: Project Management Support, Estimating Support and Operations Support. We work alongside business owners, management teams and existing personnel to provide additional resources, experience and expertise where needed. Whether assisting with individual assignments, ongoing workloads or operational improvements, our services are structured around the specific needs of each business and the level of support required.",
  },
];

const contact = { label: "Contact Us", href: "/operations/#contact" };
export const operationsServices: CarouselSlide[] = [
  {
    title: "Project Management Support",
    lead: "Helping businesses manage project demands and responsibilities.",
    text: "We provide project management support to construction businesses requiring additional resources, experience or expertise. From project planning and coordination to financial tracking and project closeout, we work alongside existing teams to help manage project demands and responsibilities. Our flexible approach allows businesses to access professional project management support when needed, without the commitment or additional overhead associated with increasing their permanent workforce.",
    action: contact,
  },
  {
    title: "Estimating Support",
    lead: "Helping businesses increase capacity and pursue new opportunities.",
    text: "We provide estimating support to construction businesses looking to increase their estimating capacity or supplement their existing resources. From quantity takeoffs and cost development to scope reviews and tender preparation, we assist businesses in developing thorough and competitive estimates. Our flexible approach allows businesses to respond to fluctuating workloads and pursue new opportunities without the need to maintain additional permanent estimating resources.",
    action: contact,
  },
  {
    title: "Operations Support",
    lead: "Helping businesses improve processes and operational performance.",
    text: "We provide operational support to construction businesses looking to improve how they function, manage responsibilities and address challenges. From reviewing existing processes and developing systems to organizational structure and performance management, we work alongside business owners and management teams to identify and implement practical improvements. Our flexible approach provides access to professional experience and expertise without the need to expand existing management teams.",
    action: contact,
  },
];

export const operationsTeam: CarouselSlide[] = [
  {
    title: "Liam Dillon",
    lead: "Founder & Consultant",
    image: "https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_440/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg",
    imageAlt: "Liam Dillon portrait",
    action: { label: "Read Liam’s Story", href: "/liam/?from=operations" },
  },
  {
    title: "Join our team",
    text: "We’re always looking for dedicated people to grow with us. If you have experience in estimating, project management or construction operations and want to help businesses run better, let’s connect.",
    action: contact,
  },
];

// Temporary copy until the first client-approved example is available.
export const operationsWork = "We share project examples with client permission. Contact us to discuss experience relevant to your project.";
