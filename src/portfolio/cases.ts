// The six case studies. Text was checked against each brand's own guideline pages.
const files = import.meta.glob("./assets/work/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
export const shot = (name: string) => files[`./assets/work/${name}.jpg`];

export interface Case {
  id: string; name: string; tag: string; year: string; title: string; summary: string; intro: string;
  idea: string[]; mark: string; system: string[]; services: string[]; behance: string;
  images: { src: string; alt: string }[];
}
const pics = (id: string, alts: string[]) => alts.map((alt, i) => ({ src: shot(`${id}-${i + 1}`), alt }));

export const cases: Case[] = [
  {
    id: "axerio", name: "Axerio", tag: "Luxury jewelry", year: "2024",
    title: "Axerio: Modern Luxury in Black and Silver",
    summary: "A refined expression of modern luxury in jewelry design, built on one sharp and confident wordmark.",
    intro: "Axerio is a luxury jewelry brand. It needed an identity that feels expensive before a single piece is shown: dark, quiet and precise, with the jewelry always as the brightest thing on the page.",
    idea: ["Two beams of light cross to form the X, the center of the name.", "Dark surfaces give the jewelry all the attention."],
    mark: "The wordmark is cut with straight, faceted edges. The X stands alone as the brand symbol, from the browser tab to the packaging.",
    system: ["A palette of black, silver and white.", "Clear rules for typefaces, weights, scaling and common mistakes.", "Layouts for stationery and product cards."],
    services: ["Brand identity", "Wordmark", "Brand guidelines"], behance: "https://www.behance.net/gallery/245110401/AXerio",
    images: pics("axerio", ["Axerio wordmark over crossing beams of light", "Two Axerio cards showing diamond necklaces", "Axerio symbol in a browser tab", "Typography chapter of the Axerio guidelines"]),
  },
  {
    id: "questify_ai", name: "Questify AI", tag: "AI academic assistant", year: "2024",
    title: "Questify AI: Study Smarter, with Precision",
    summary: "An AI study platform that tailors study paths, tracks progress and finds weak points.",
    intro: "Questify AI is a study assistant that looks at academic performance and creates a personal learning path. The identity had to feel intelligent and friendly at the same time, for students who use it every day.",
    idea: ["The letter Q and an AI spark become one symbol.", "The outer shape stands for the work of studying. The spark inside stands for guidance."],
    mark: "A primary Q loop holds a diamond-shaped spark at its core. It works as a square icon, so it stays clear on any screen.",
    system: ["A bright blue that stands out next to neutral study tools.", "One icon that works in app, browser and print.", "Mockups for the website, the app, documents and merchandise."],
    services: ["Brand identity", "Logo design", "Brand applications"], behance: "https://www.behance.net/gallery/244277807/Questify-AI-Full-brand",
    images: pics("questify_ai", ["Hand holding a white mug with the Questify AI logo", "Questify AI symbol stitched in blue on dark fabric", "Blue Questify AI folder with the white symbol", "Questify AI website on a dark laptop", "Questify AI app on a phone"]),
  },
  {
    id: "onyxium", name: "Onyxium", tag: "Software company", year: "2024",
    title: "Onyxium: A Glowing Identity for Software",
    summary: "A full brand system for a company that builds custom software, websites and cloud systems.",
    intro: "Onyxium helps businesses through technology. It needed an identity that looks at home on screens, feels advanced, and stays consistent from an app icon to a wall sign.",
    idea: ["Layered curves form a glowing core inside a circle.", "Deep navy makes the bright blues feel lit from within."],
    mark: "The symbol is drawn on a grid of overlapping circles. The wordmark repeats its round shapes and carries a small bright peak on the letter i.",
    system: ["Onyxium Blue, Azure, Light Azure and Navy.", "Blanquotey for headlines and Syne for text.", "Rules for app icons, web and social media."],
    services: ["Brand identity", "Logo design", "Brand guidelines"], behance: "https://www.behance.net/gallery/236882049/ONYXIUM-software-full-brand-Identity",
    images: pics("onyxium", ["Onyxium symbol and wordmark on dark angular shapes", "Construction grid of the Onyxium symbol", "Four color versions of the Onyxium symbol", "Onyxium logo on a large screen with a person walking past", "Onyxium social media guideline page"]),
  },
  {
    id: "open_session", name: "Open Session", tag: "Mental well-being", year: "2023",
    title: "Open Session: Healing Through Connection",
    summary: "A warm identity for a therapy platform, where two people meet in one shape.",
    intro: "Open Session believes that the connection between a therapist and a client is the foundation of healing. The brand had to feel safe and human, without the cold look that health services often have.",
    idea: ["Two figures reach out to each other.", "Together they form an open circle: a safe space and a cycle of growth."],
    mark: "The two figures form the letters O and S. The colors move from calm teal to warm orange as one person reaches the other.",
    system: ["Teal, blue, red and orange used as flowing shapes.", "Bold illustrations for social media.", "Stationery, bags, bottles, caps and badges."],
    services: ["Brand identity", "Logo design", "Print and merchandise"], behance: "https://www.behance.net/gallery/239772409/Open-Session-Therapy-Brand",
    images: pics("open_session", ["Open Session letterheads, shirt, cup and phone", "Open Session symbol in raised color on dark leather", "Open Session business cards on teal", "Open Session social media posts on two phones", "Dark and light Open Session paper bags"]),
  },
  {
    id: "sunzenith", name: "Sunzenith", tag: "Solar energy", year: "2024",
    title: "Sunzenith: The Sun at Its Highest Point",
    summary: "A bold, solar-inspired identity for a renewable energy company.",
    intro: "Sunzenith works in renewable energy. The identity balances the warmth of the sun with the trust people expect from an energy company.",
    idea: ["The name means the sun at its peak, so the logo shows exactly that.", "One warm orange sun against a strong blue."],
    mark: "The letters Z and N open into an arc, the path of the sun across the sky. The orange sun sits at its highest point.",
    system: ["Strong blue, white and one orange accent.", "Versions for light and dark backgrounds.", "Signage in metal with solar panel details."],
    services: ["Visual identity", "Logo design", "Signage"], behance: "https://www.behance.net/gallery/232750275/sunzenith-solar-energy",
    images: pics("sunzenith", ["Sunzenith metal sign at a building entrance", "White Sunzenith logo with an orange sun on blue"]),
  },
  {
    id: "daphne_Hecko", name: "DH Legal Ops", tag: "Legal operations", year: "2024",
    title: "DH Legal Ops: Precision in a Pen Stroke",
    summary: "An identity for a company that runs operations for law firm owners.",
    intro: "DH Legal Ops takes the operational work off law firm owners, so they can focus on practicing law and serving clients. The brand needed to look as reliable as the firms it supports.",
    idea: ["The initials d and h share one strong shape.", "A fountain pen nib is hidden between them, the classic tool of the legal world."],
    mark: "The stem of the h turns into a pen nib. The empty space inside it keeps the mark sharp, even at small sizes.",
    system: ["Deep burgundy and gold, with tints for documents.", "Horizontal, vertical and icon-only versions.", "Business cards, billboards, clothing and social posts."],
    services: ["Brand identity", "Logo design", "Print and merchandise"], behance: "https://www.behance.net/gallery/233839147/Brand-Identity-For-Law-Firms",
    images: pics("daphne_Hecko", ["Gold DH Legal Ops logo on a leather desk pad", "Burgundy and gold DH Legal Ops business cards", "Gold DH Legal Ops poster on a brick wall", "White and black DH Legal Ops shirts", "DH Legal Ops billboard on a building"]),
  },
];
