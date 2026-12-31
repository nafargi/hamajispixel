// All text and links for the main portfolio pages live here.
import { BookOpen, FolderOpen, HeartHandshake, House, PencilRuler, Send, Shapes, Star, UserRound } from "lucide-react";
import { cases, shot } from "./cases";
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
import daphne from "./assets/reviews/daphne.jpg";
import rustam from "./assets/reviews/rustam.jpg";
import allan from "./assets/reviews/allan.jpg";
import nahom from "./assets/reviews/nahom.jpg";
import afrimed from "./assets/campaigns/afrimed-health.jpg";
import goterra from "./assets/campaigns/goterra.jpg";
import muna from "./assets/campaigns/muna-coffee.jpg";
import siteHome from "./assets/site/site-1.jpg";
import siteCases from "./assets/site/site-2.jpg";
import siteProjects from "./assets/site/site-3.jpg";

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

// `section` is the part of the home page that lights this item up while scrolling.
export const nav = [
  { label: "Home", to: "/#home", section: "home", icon: House },
  { label: "About Me", to: "/#about", section: "about", icon: UserRound },
  { label: "My Services", to: "/services", section: "services", icon: HeartHandshake },
  { label: "Projects", to: "/projects", section: "projects", icon: FolderOpen },
  { label: "Case Studies", to: "/case-studies", section: "", icon: BookOpen },
  { label: "Logos", to: "/logos", section: "", icon: Shapes },
  { label: "Creative Edge", to: "/#creative-edge", section: "creative-edge", icon: PencilRuler },
  { label: "Clients", to: "/#clients", section: "clients", icon: Star },
  { label: "Connect Me", to: "/contact", section: "contact", icon: Send },
];

export const footerLinks = [
  { title: "Quick Links", links: [{ label: "Home", to: "/#home" }, { label: "About", to: "/#about" }, { label: "Services", to: "/services" }, { label: "Contact", to: "/contact" }] },
  { title: "Work", links: [{ label: "Projects", to: "/projects" }, { label: "Case Studies", to: "/case-studies" }, { label: "Logos", to: "/logos" }, { label: "Questions", to: "/#faq" }] },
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

// Social media campaigns, shown in full on the Digital Marketing page.
export const campaigns = [
  { name: "Afrimed Health", field: "Healthcare", image: afrimed, alt: "Blue and white Afrimed Health posts with doctors and nurses" },
  { name: "GoTerra", field: "Agriculture", image: goterra, alt: "Six green GoTerra posts about farmers, fields and healthy soil" },
  { name: "Muna Coffee", field: "Coffee", image: muna, alt: "Six brown and gold Muna Coffee posts with hot and iced drinks" },
];

const byId = (...ids: string[]) => ids.map((id) => cases.find((c) => c.id === id)!);
// The home page, the Services pages and Creative Edge all read this one list.
export const services = [
  {
    id: "brand-identity", title: "Brand Identity & Graphic Design", image: shot("open_session-2"), second: shot("onyxium-2"), third: shot("daphne_Hecko-1"),
    body: "Marks and visual systems that keep every part of a brand connected.",
    points: ["Logo design", "Visual identity systems", "Brand guidelines", "Business cards", "Marketing materials"],
    description: ["Your identity is what people recognize before they read a word. I start with your business, your audience and your position, so every design choice has a clear reason.", "Then I design the logo, the type and the colors together, and write the guideline that keeps them consistent on cards, print and screens."],
    process: [["Direction", "I learn your business and we agree on a clear visual direction."], ["Design", "The mark, type and colors are drawn and refined with your feedback."], ["Guide", "You receive the files with clear rules for using them."]],
    more: ["A good mark has an idea inside it. Open Session shows two people reaching for each other. DH Legal Ops hides a pen nib between two letters.", "That idea is what makes a logo easy to remember, on a business card or on a wall sign."],
    cases: byId("open_session", "daphne_Hecko", "onyxium"), campaigns: [],
  },
  {
    id: "digital-marketing", title: "Digital Marketing & Creative Design", image: afrimed, second: shot("open_session-4"), third: shot("onyxium-5"),
    body: "Campaign visuals made for the feeds where people meet your brand.",
    points: ["Social media creatives", "Meta Ads", "Campaign graphics", "Ad creatives", "Promotional designs"],
    description: ["People scroll fast. I design posts and ads with one clear message, so your brand is understood in a moment.", "Every piece in a campaign shares the same colors, type and style. One post works alone, and all of them together look like one brand."],
    process: [["Message", "We choose what the campaign should say and who it is for."], ["Design", "I create a set of visuals from your brand's colors, type and pictures."], ["Hand over", "You receive organized files in the right sizes, ready to publish."]],
    more: ["Open Session uses bold shapes in its own colors, so each post is recognized before the logo is seen.", "Onyxium has clear rules for social media, so every new post keeps the same look."],
    cases: byId("open_session"), campaigns,
  },
  {
    id: "product-design", title: "UI/UX & Product Design", image: shot("questify_ai-4"), second: shot("questify_ai-5"), third: shot("axerio-3"),
    body: "Clear, consistent screens, from the first wireframe to a working prototype.",
    points: ["User interfaces", "User experience", "Design systems", "Dashboards", "Wireframes", "Prototyping"],
    description: ["A good product is easy to use the first time. I plan what each screen must do before I decide how it looks.", "Buttons, forms, colors and type become one design system, so new screens stay consistent as your product grows."],
    process: [["Plan", "We list the people, the tasks and the screens they need."], ["Wireframe", "I arrange each screen in a simple form, so changes are quick."], ["Prototype", "You click through the real design before anything is built."]],
    more: ["The same rules work on a phone and on a laptop, so people never have to learn your product twice.", "Your brand is part of the product too, down to the small icon in a browser tab."],
    cases: byId("questify_ai"), campaigns: [],
  },
  {
    id: "frontend-engineering", title: "Frontend Engineering", image: siteHome, second: siteCases, third: siteProjects,
    body: "Designs turned into fast, responsive websites and interfaces.",
    points: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Responsive interfaces", "Frontend development"],
    description: ["I turn the design into a real website or interface, so nothing is lost between the picture and the finished page.", "Pages are built from reusable parts, which makes them easier to change and extend later."],
    process: [["Set up", "We agree on the pages, the content and the tools."], ["Build", "Each part is built to match the design on phone, tablet and desktop."], ["Launch", "Everything is checked, then your site goes live."]],
    more: ["This portfolio is one example. It is built with React, TypeScript and Tailwind CSS.", "Movement is used with care, and it switches off for visitors who prefer less motion."],
    cases: byId(), campaigns: [],
  },
];
export const steps = [
  { title: "Discovery", body: "I learn your business, audience and goals." },
  { title: "Strategy", body: "We define your brand's position and personality." },
  { title: "Design", body: "I create the logo, colors, type and core visuals." },
  { title: "Delivery", body: "You receive the full system with clear guidelines." },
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

// Real client reviews, word for word. Photos come from each client's own Upwork profile.
// `focus` and `zoom` frame the face in the square crop. Without a photo, initials are shown.
export interface Review { id: string; name: string; text: string; rating: number; photo?: string; focus?: string; zoom?: number }
export const reviews: Review[] = [
  { id: "daphne-rebrand", name: "Daphne Hecko", rating: 5, photo: daphne, focus: "62%", text: "Went above and beyond with my logo needs and other design needs such as business cards. I was able to completely rebrand my consulting business with a new name in confidence." },
  { id: "rustam", name: "Rustam Rakhmanov", rating: 5, photo: rustam, focus: "48%", text: "Easy communication. Good performance. Thank you very much!" },
  { id: "allan", name: "Allan Montague", rating: 5, photo: allan, focus: "46%", zoom: 1.6, text: "Nafargi gave me what I was looking for. After explaining things a bit, he gave me good work." },
  { id: "daphne-repeat", name: "Daphne Hecko", rating: 5, photo: daphne, focus: "62%", text: "Always satisfied with the work; Repeat customer" },
  { id: "nahom", name: "Nahom Tasew", rating: 5, photo: nahom, focus: "50%", zoom: 1.25, text: "Exceptional experience! Nafargi truly captured the energy and movement required for a sportswear brand. He delivered a logo that is both modern and versatile, working perfectly across different fabrics and digital platforms. The attention to detail and professional eye for branding was exactly what I needed. Highly recommended for any high-end design work!" },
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
