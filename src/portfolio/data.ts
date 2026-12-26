// All text and links for the main portfolio pages live here.
import portrait640 from "./assets/profile/portrait-640.webp";
import portrait1100 from "./assets/profile/portrait-1100.webp";
import pispace from "./assets/projects/pispace-1600.webp";
import pispaceS from "./assets/projects/pispace-800.webp";
import cybsec from "./assets/projects/cybsecjobs-1600.webp";
import cybsecS from "./assets/projects/cybsecjobs-800.webp";
import negarit from "./assets/projects/negarit-1600.webp";
import negaritS from "./assets/projects/negarit-800.webp";
import aureva from "./assets/projects/aureva-1600.webp";
import aurevaS from "./assets/projects/aureva-800.webp";

export const profile = {
  name: "Nafargi Damena",
  brand: "Hamajis Pixel",
  role: "Brand identity designer",
  portrait: portrait640,
  portraitLarge: portrait1100,
  email: "nafargidamena@gmail.com",
  calendly: "https://calendly.com/nafargidamena",
  formEndpoint: "https://formspree.io/f/xreywpkk",
};

export const socials = [
  { label: "Behance", short: "Bē", href: "https://www.behance.net/nafargi" },
  { label: "LinkedIn", short: "in", href: "https://www.linkedin.com/in/nafargidamena/" },
  { label: "Instagram", short: "Ig", href: "https://instagram.com/nafargi" },
  { label: "Upwork", short: "Up", href: "https://www.upwork.com/freelancers/~013898fd17f63004bb" },
];

export const nav = [
  { label: "Home", to: "/#home" },
  { label: "About Me", to: "/#about" },
  { label: "My Services", to: "/#services" },
  { label: "Projects", to: "/projects" },
  { label: "Logos", to: "/logos" },
  { label: "Clients", to: "/#clients" },
  { label: "Faq", to: "/#faq" },
  { label: "Contact Me", to: "/#contact" },
];

export const footerLinks = [
  { title: "Quick Links", links: [{ label: "Home", to: "/#home" }, { label: "About", to: "/#about" }, { label: "Services", to: "/#services" }, { label: "Contact", to: "/#contact" }] },
  { title: "Work", links: [{ label: "Projects", to: "/projects" }, { label: "Logo archive", to: "/logos" }, { label: "Process", to: "/#process" }, { label: "Pricing", to: "/#pricing" }] },
];

export interface Project {
  id: string;
  name: string;
  tags: string[];
  summary: string;
  image: string;
  imageSmall: string;
  alt: string;
  // Optional: each one appears on the project page only when it is filled in.
  role?: string;
  timeline?: string;
  tools?: string;
  link?: string;
  sections?: { title: string; body: string }[];
  gallery?: { src: string; alt: string }[];
}

export const projects: Project[] = [
  {
    id: "pispace",
    name: "PiSpace Innovation",
    tags: ["Brand identity", "Logo design"],
    summary: "An interlocking mark for PiSpace Innovation, simple enough to be stamped straight onto hardware.",
    image: pispace,
    imageSmall: pispaceS,
    alt: "PiSpace Innovation logo printed on the round end cap of a black metal device",
  },
  {
    id: "cybsecjobs",
    name: "Cybsecjobs",
    tags: ["Brand identity", "Wordmark"],
    summary: "A letter C wrapped around a key-like form, paired with a custom rounded wordmark.",
    image: cybsec,
    imageSmall: cybsecS,
    alt: "White Cybsecjobs logo on flowing blue shapes",
  },
  {
    id: "negarit",
    name: "Negarit",
    tags: ["Brand identity", "Logo design"],
    summary: "A folded, circular N in warm orange, set beside a clean and confident wordmark.",
    image: negarit,
    imageSmall: negaritS,
    alt: "Negarit logo above a glowing orange stage",
  },
  {
    id: "aureva",
    name: "Aureva",
    tags: ["Brand identity", "Emblem"],
    summary: "A looping line emblem and an elegant serif wordmark, with the line “elevate your everyday.”",
    image: aureva,
    imageSmall: aurevaS,
    alt: "White Aureva emblem and wordmark over layered green leaves",
  },
];

const caseImages = import.meta.glob("./assets/cases/*.webp", { eager: true, import: "default" }) as Record<string, string>;
export const caseStudies = [
  { id: "axerio", name: "Axerio", tag: "Luxury jewelry" },
  { id: "questify_ai", name: "Questify AI", tag: "AI academic assistant" },
  { id: "onyxium", name: "Onyxium", tag: "Luxury and lifestyle" },
  { id: "open_session", name: "Open Session", tag: "Mental well-being" },
  { id: "sunzenith", name: "Sunzenith", tag: "Solar energy" },
  { id: "daphne_Hecko", name: "DH Legal Ops", tag: "Legal operations" },
].map((c) => ({ ...c, image: caseImages[`./assets/cases/${c.id}.webp`] }));

const clientImages = import.meta.glob("./assets/clients/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const clientNames: Record<string, string> = {
  "afrimed-health": "Afrimed Health", cybsecjobs: "Cybsecjobs", "dh-legal-ops": "DH Legal Ops", goterra: "GoTerra",
  "is-hub": "IS Hub", "mark-orb": "Onyxium", kenasi: "Kenasi", "lomi-delivery": "Lomi Delivery", mikolsy: "Mikolsy", negarit: "Negarit",
  "nova-tutor": "Nova Tutor", pispace: "PiSpace Innovation", rabex: "Rabex", sunzenith: "Sunzenith",
};
// Named wordmarks run in the first row, symbols in the second.
export const clientLogos = Object.entries(clientImages).map(([path, src]) => {
  const id = path.split("/").pop()!.replace(".webp", "");
  return { id, src, name: clientNames[id] ?? "", symbol: id.startsWith("mark-") || id === "cybsecjobs" || id === "dh-legal-ops" };
});

export const about =
  "I believe every design decision should be a strategic one. I don't just create logos. I build complete visual systems that hold attention, earn trust and stay useful for years.";

export const facts = [
  { value: "10", label: "Brand projects to explore" },
  { value: "80+", label: "Designs in the logo archive" },
  { value: "1–3", label: "Weeks for a typical project" },
];

export const services = [
  { title: "Brand strategy", body: "I define your brand's vision and position first, so every design choice after that has a clear reason.", image: negaritS },
  { title: "Visual identity", body: "Logo, typography, color and the system that holds them together, designed as one piece.", image: aurevaS },
  { title: "Digital assets", body: "Website, social media and marketing visuals that match your brand everywhere people meet it.", image: cybsecS },
  { title: "Brand guidelines", body: "A clear guide that keeps your brand consistent, whoever is using it.", image: pispaceS },
];

export const reasons = [
  { title: "Full refund on phase one", body: "If you don't love the first phase of the design, you get your money back. No questions asked.", image: aurevaS },
  { title: "Reasons, not decoration", body: "Every choice is intentional, so your brand supports where your business is going.", image: cybsecS },
  { title: "A complete system", body: "Logo files, color palette, typography and a guideline you can hand to anyone.", image: pispaceS },
  { title: "Help after delivery", body: "I stay available to help you apply the brand once the project is finished.", image: negaritS },
];

// `level` sets both the number and how far the color fills. Change it to your own rating.
export const tools = [
  { short: "Ai", name: "Illustrator", level: 90 },
  { short: "Ps", name: "Photoshop", level: 85 },
  { short: "Fi", name: "Figma", level: 95 },
  { short: "Sk", name: "Sketchbook", level: 90 },
];

export const stages = [
  { when: "Stage 1", title: "Strategy", body: "I learn your business, audience and goals, then define where the brand should stand." },
  { when: "Stage 2", title: "Design", body: "Logo, color, typography and core visuals, refined with your feedback." },
  { when: "Stage 3", title: "Delivery", body: "The complete brand system, with guidelines for consistent use." },
];

export const plans = [
  { tab: "Starter", title: "Starter brand", body: "For a new business that needs its first professional identity.", price: "$100–$300" },
  { tab: "Standard", title: "Standard brand", body: "For a growing business that needs a fuller set of brand assets.", price: "$300–$1000" },
  { tab: "Full", title: "Full brand system", body: "For a business that needs its identity applied across many places.", price: "$1000+" },
];
export const included = ["Logo files", "Color palette", "Typography", "Brand guideline", "Rounds of revision", "Full refund on phase one"];

// One circle each on the dotted line. When you have a real client review, put it in `text`.
export const clients = [
  { name: "PiSpace Innovation", text: "An interlocking mark, simple enough to be stamped straight onto hardware.", image: pispaceS },
  { name: "Cybsecjobs", text: "A letter C wrapped around a key-like form, with a custom rounded wordmark.", image: cybsecS },
  { name: "Negarit", text: "A folded, circular N in warm orange, beside a clean and confident wordmark.", image: negaritS },
  { name: "Aureva", text: "A looping line emblem and an elegant serif wordmark.", image: aurevaS },
  { name: "Sunzenith", text: "A brand identity and full guidelines for solar energy.", image: caseImages["./assets/cases/sunzenith.webp"] },
  { name: "Onyxium", text: "A brand identity and full guidelines for luxury and lifestyle.", image: caseImages["./assets/cases/onyxium.webp"] },
  { name: "DH Legal Ops", text: "A brand identity and full guidelines for legal operations.", image: caseImages["./assets/cases/daphne_Hecko.webp"] },
];

export const faqs = [
  { q: "What makes your approach different?", a: "I build brand systems, not single visuals. Every decision is intentional, so your brand looks refined and is aligned with your growth." },
  { q: "How long does a branding project take?", a: "Usually 1 to 3 weeks, depending on the scope. Quality and careful work come before speed." },
  { q: "What will I receive at the end?", a: "A complete brand system: logo files, color palette, typography and a structured guideline for using them on any platform." },
  { q: "Do you offer revisions?", a: "Yes. Each project includes a set number of revision rounds to refine the direction until it fits your vision." },
  { q: "What if I don't like the first concept?", a: "We agree on strategy and direction early to avoid that, then refine from your feedback. If the first phase still isn't right, you can have a full refund." },
  { q: "Do you help after the project?", a: "Yes. I offer guidance on applying your brand after delivery." },
];

export const budgets = ["$100 - $300", "$300 - $1000", "$1000+"];
