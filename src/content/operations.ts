import type { CarouselSlide } from "../components/SectionCarousel";

/**
 * Draft Operations Consulting copy for the preview site.
 * Service leads come from the Phase 1 designer brief; the paragraphs are drafts
 * awaiting Liam's approval. No client results, statistics or testimonials are stated.
 */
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
    lead: "Better construction businesses, built on clear operations.",
    text: "Every project depends on the business behind it: how work is estimated, planned, tracked and handed over. When those basics are clear, teams spend less time reacting and more time building.\n\nWe believe well-run construction businesses create better projects, steadier workplaces and stronger communities.",
  },
  {
    title: "Our Mission",
    lead: "Helping construction businesses slow down, see clearly and operate better.",
    text: "Running projects and a business at the same time leaves little room to step back. Estimates, schedules, costs and handoffs compete for the same attention.\n\nOur mission is to give owners and project teams practical support with the work behind the building, so decisions are made with clear information.",
  },
  {
    title: "What We Do",
    lead: "Practical operations support for construction businesses.",
    text: "Nostra Cura Consulting Group Inc. works alongside owners, estimators and project teams. We provide project management support, estimating support and operations support, sized to what a job or a business needs.\n\nWe work with your existing team and systems and help where the pressure is highest.",
  },
];

const contact = { label: "Contact Us", href: "/operations/#contact" };
const proposal = { label: "Request a Proposal", href: "/operations/#contact" };
const consultation = { label: "Book a Consultation", href: "/operations/#contact" };

export const operationsServices: CarouselSlide[] = [
  {
    title: "Project Management Support",
    lead: "Get help tracking costs, coordinating trades and closing out a job.",
    text: "Demanding projects stretch even experienced teams. We support your project managers with coordination, cost tracking and closeout, so the job keeps moving and nothing is left open at the end.\n\nSupport can cover a single phase or run alongside your team for the length of the job.",
    action: proposal,
  },
  {
    title: "Estimating Support",
    lead: "Get a quantity takeoff and scope review before the tender closes.",
    text: "When bids stack up, estimating becomes the bottleneck. We help with quantity takeoffs, scope checks and tender preparation, so your numbers are complete before they go out.\n\nSend us the drawings and the closing date, and we will tell you what we can take on.",
    action: proposal,
  },
  {
    title: "Operations Support",
    lead: "Clarify who owns each handoff from estimating to delivery.",
    text: "Work often slips in the gaps between people: between the estimate and the project team, between the office and the site. We help map those handoffs, agree who owns each one and set up simple routines that keep them working.\n\nThe aim is fewer surprises on a busy week.",
    action: proposal,
  },
];

export const operationsTeam: CarouselSlide[] = [
  {
    title: "Liam Dillon",
    lead: "Founder & Consultant",
    image: "https://res.cloudinary.com/dzytbkc5l/image/upload/f_auto,q_auto,w_440/liam/68ee59cb1509a05d8708757d_main_Liam_ewlmpq.jpg",
    imageAlt: "Liam Dillon portrait",
    action: { label: "Liam’s Operations Profile", href: "/operations/liam/" },
  },
  {
    title: "Join our team",
    text: "We’re always looking for dedicated people to grow with us. If you have experience in estimating, project management or construction operations and want to help businesses run better, let’s connect.",
    action: contact,
  },
];

export const operationsWork: CarouselSlide[] = [
  {
    title: "Project examples",
    lead: "We publish examples of our work only with each client’s permission.",
    text: "Each example will set out the challenge the client faced, what NCCG contributed and the result. Examples for Operations Consulting will be added here as they are approved.\n\nIn the meantime, we are glad to talk through relevant experience directly.",
    action: consultation,
  },
];
