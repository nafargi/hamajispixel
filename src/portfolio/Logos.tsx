// The logo archive: every mark on one wall of squares.
import { profile } from "./data";
import { Contact } from "./blocks";
import { Button, Divider, usePage } from "./ui";
import { Head } from "./WorkPages";
import Shell from "./Shell";

const files = import.meta.glob("./assets/logos/*.jpg", { eager: true, import: "default" }) as Record<string, string>;

// Each number is the file name in assets/logos. A logo without a line here still shows.
const names: Record<number, string> = {
  1: "IS Hub", 2: "White JPL monogram on blue", 3: "Dallin Estate Management", 4: "Blue letter S made of two arrows", 5: "Sunzenith", 6: "Blue Care", 8: "FlowSync",
  9: "Wonder Vision", 10: "Wisdom Wave", 11: "Folded dark X on green", 12: "White looped monogram on navy", 13: "Blue letter C around a key shape", 14: "Aurora Web",
  15: "Lightning bolt inside a blue ring", 16: "White figure holding up a flame", 17: "DH Legal Ops", 18: "Carpe Diem Enterprises", 19: "White block shape with round cuts",
  20: "Blue and yellow HS monogram", 21: "FlowSync symbol", 22: "White slanted bars with two dots", 23: "Blue sphere with a white ring", 24: "Three stacked mint layers", 25: "Ink House",
  26: "Code Directors", 27: "Green winged figure", 28: "EE Window", 29: "Avalon", 30: "UK Box", 31: "Growers", 32: "Code brackets joined by a line and two circles", 33: "Oromo Names",
  35: "Blessing", 36: "White spark inside a blue shape", 37: "DH Dog Sitting", 38: "Corner Divide", 39: "Harp on a green circle", 41: "GoTerra", 43: "Tilet Leathers", 45: "New Netro",
  46: "Sara Song", 47: "One", 48: "Golden bird forming a letter Y", 49: "Z Duck PLC", 50: "ED Consultancy", 51: "Robel Bass", 52: "Tilet Media", 53: "Open Session",
  54: "Green C++ symbol", 56: "Transformation", 58: "Four joined puzzle pieces", 59: "Letter H wearing headphones", 60: "Bulloo Construction", 61: "HP monogram in black and orange",
  62: "The Good Company Group", 63: "Four white leaf shapes forming double B", 64: "Xylon Craft", 65: "Two linked white rings on purple", 66: "White woven X on brown", 67: "Angular white S on orange",
  68: "White crossing arrows on red", 69: "White interlocking B monogram", 70: "White letters C and B joined", 71: "Ambar", 72: "White folded ribbon on orange", 73: "Two thin layers on blue",
  74: "White zigzag line with two dots", 75: "Joly", 76: "Three-part knot inside a ring", 78: "Maze-like letter S on blue", 79: "White X shield inside a circle", 80: "Yellow figure inside a ring",
  81: "JPL monogram in a white circle", 82: "House between two curved lines", 83: "Music note wearing glasses", 84: "White W with a small gold crown", 85: "Kaonten", 86: "White striped H on black",
  87: "White nested arches on orange", 88: "Letter D as a lime slice", 89: "Vondar", 90: "Fortiron", 753: "White DP monogram on green",
};

// Shown at double size. Seven of them fill the wall of 83 with no gaps in 4 or 2 columns.
const large = [4, 17, 33, 48, 60, 70, 80];

const logos = Object.entries(files)
  .map(([path, src]) => ({ id: parseInt(path.split("/").pop()!, 10), src }))
  .sort((a, b) => a.id - b.id);

const Logos = () => {
  usePage("Logos");
  return (
    <Shell>
      <Head tag="Logos" title="Every Mark Has a Reason" lead={`${logos.length} symbols, wordmarks and monograms from my archive.`}>
        <Button href={profile.calendly}>Book a call</Button>
      </Head>
      <Divider />
      <section className="hp-section">
        <h2 className="hp-sr">Logo archive</h2>
        <ul className="hp-wall">
          {logos.map((l, i) => (
            <li key={l.id} className={large.includes(l.id) ? "is-large" : ""}>
              <img src={l.src} width="720" height="720" loading={i < 8 ? undefined : "lazy"} decoding="async" alt={names[l.id] ?? "Logo design"} />
            </li>
          ))}
        </ul>
      </section>
      <Contact />
    </Shell>
  );
};
export default Logos;
