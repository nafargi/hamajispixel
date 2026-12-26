import { Fragment, ReactNode, useEffect } from "react";
import { Link } from "react-router-dom";
import { profile } from "./data";

export const Mark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 1495 1393" fill="currentColor" className={className} aria-hidden="true">
    <path d="M0 67.8926L75.3624 67.8838C204.597 67.8689 309.375 172.622 309.39 301.857L309.516 1392.68L42.1535 1392.71C18.9575 1392.71 0.1513 1373.91 0.148613 1350.71L0 67.8926Z" />
    <path d="M534.305 221.238L843.667 221.202L843.803 1392.62L790.44 1392.63C649.056 1392.65 534.427 1278.04 534.411 1136.66L534.305 221.238Z" />
    <path d="M1111.02 374.9L1420.38 374.865L1420.44 901.221C1420.44 918.342 1406.56 932.223 1389.44 932.225L1111.08 932.257L1111.02 374.9Z" />
    <path d="M534.328 374.627L534.296 93.8261C534.294 79.4667 545.933 67.8247 560.293 67.8231L1110.72 67.7593L1110.76 374.56L534.328 374.627Z" />
    <path d="M0.101562 932.521L0.0660201 625.721L1378.13 625.561L1378.17 894.362C1378.17 915.349 1361.16 932.364 1340.17 932.366L0.101562 932.521Z" />
    <path d="M1185 0.0371094L1461.36 0.00509328C1479.59 0.0029819 1494.36 14.7759 1494.37 33.0013L1494.4 309.21L1185.04 309.246L1185 0.0371094Z" />
  </svg>
);

export const Arrow = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M6 18 18 6M8 6h10v10" />
  </svg>
);

export const Star = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 19 19" className={`hp-star ${className}`} aria-hidden="true">
    <path d="M9.5 .8 12 7l6.200 2.500L12 12l-2.500 6.200L7 12 .8 9.500 7 7Z" fill="#fff" fillOpacity=".24" stroke="#fff" strokeOpacity=".3" />
  </svg>
);

// Animated text is split into letters, so screen readers get one plain copy instead.
export const Txt = ({ text, m, roll }: { text: string; m?: string; roll?: boolean }) => (
  <Fragment key={text}><span className="hp-sr">{text}</span><span aria-hidden="true" data-m={m} data-roll={roll ? "" : undefined}>{text}</span></Fragment>
);

type ButtonProps = { to?: string; href?: string; light?: boolean; type?: "submit"; disabled?: boolean; children: string };
export const Button = ({ to, href, light, type, disabled, children }: ButtonProps) => {
  const cls = `hp-btn${light ? " is-light" : ""}`;
  const inner = <span className="hp-btnin"><i /><span className="hp-btntext" key={children}><Txt text={children} roll /></span><span className="hp-btnicon"><Arrow /></span></span>;
  if (to) return <Link to={to} className={cls}>{inner}</Link>;
  if (href) return <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{inner}</a>;
  return <button type={type} disabled={disabled} className={cls}>{inner}</button>;
};

export const Tag = ({ text, load }: { text: string; load?: boolean }) => (
  <p className="hp-pill"><i className="hp-dot" /><Txt text={text} m={load ? "tagload" : "tag"} /></p>
);

export const Divider = () => <div className="hp-divider" aria-hidden="true"><Star className="is-left" /><Star /></div>;

// Digits roll like a counter and stop on the real value.
export const Counter = ({ value, small }: { value: string; small?: boolean }) => (
  <span className={`hp-counter${small ? " is-small" : ""}`}>
    <span className="hp-sr">{value}</span>
    {value.split("").map((c, i) => (
      <span key={i} className="hp-col" aria-hidden="true">
        <span className={i % 2 ? "is-up" : "is-down"}>
          {[c, ...(/\d/.test(c) ? "23456789" : c.repeat(8)), c].map((d, n) => <b key={n}>{d}</b>)}
        </span>
      </span>
    ))}
  </span>
);

export const Section = ({ id, label, title, children }: { id?: string; label: string; title: string; children: ReactNode }) => (
  <>
    <Divider />
    <section id={id} className="hp-section">
      <div className="hp-head"><Tag text={label} /><h2><Txt text={title} m="title" /></h2></div>
      {children}
    </section>
  </>
);

export const usePage = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} | ${profile.brand}` : `${profile.brand} | ${profile.name}, brand identity designer`;
  }, [title]);
};
