// Client reviews, set as a ruled page that joins the grid lines of the site.
import { Review, reviews } from "./data";
import { Star } from "./ui";

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

const Rating = ({ value }: { value: number }) => (
  <p className="hp-rating">
    <span className="hp-sr">Rated {value.toFixed(1)} out of 5.0</span>
    <svg viewBox="0 0 92 16" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${i * 19} 0)`} fillOpacity={i < Math.round(value) ? 1 : 0.25} d="m8 .8 2.200 4.700 5.100.700-3.700 3.600.900 5.100L8 12.400l-4.500 2.500.900-5.100L.7 6.200l5.100-.700Z" />)}
    </svg>
    <span aria-hidden="true">{value.toFixed(1)} / 5.0</span>
  </p>
);

export const Face = ({ r, alt }: { r: Review; alt: string }) => (
  <span className="hp-reviewface">
    {r.photo ? <img src={r.photo} width="133" height="100" alt={alt} style={{ objectPosition: r.focus, transform: r.zoom && `scale(${r.zoom})`, transformOrigin: `${r.focus} 0` }} /> : <b aria-hidden="true">{initials(r.name)}</b>}
  </span>
);

const ReviewItem = ({ r }: { r: Review }) => (
  <li className="hp-review">
    <Star />
    <figure>
      <blockquote><p>{r.text}</p></blockquote>
      <figcaption>
        <Face r={r} alt={`Portrait of ${r.name}`} />
        <div><h3>{r.name}</h3><Rating value={r.rating} /></div>
      </figcaption>
    </figure>
  </li>
);

const Reviews = () => <ul className="hp-reviews">{reviews.map((r) => <ReviewItem key={r.id} r={r} />)}</ul>;
export default Reviews;
