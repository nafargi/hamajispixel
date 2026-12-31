import { ReactNode, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { footerLinks, nav, profile, socials } from "./data";
import { useMotion } from "./motion";
import { Button, Divider, Mark, Star, Txt } from "./ui";
import "./portfolio.css";

const Socials = () => (
  <ul className="hp-socials">
    {socials.map((s) => (
      <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}>{s.short}</a></li>
    ))}
  </ul>
);

const upwork = socials.find((x) => x.label === "Upwork")!.href;
const TopRated = () => (
  <a className="hp-rated" href={upwork} target="_blank" rel="noopener noreferrer">
    <span>Top Rated on:</span>
    <b><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" /></svg>Upwork</b>
  </a>
);

const Shell = ({ children }: { children: ReactNode }) => {
  const { pathname, hash } = useLocation();
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("home");

  useMotion(root);

  useEffect(() => {
    setOpen(false);
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
    return () => clearTimeout(t);
  }, [hash, pathname]);

  // Highlight the menu item for the section being read.
  useEffect(() => {
    if (pathname !== "/") return;
    const map: Record<string, string> = { home: "home", brands: "home", about: "about", services: "services", projects: "projects", guarantee: "projects", "creative-edge": "creative-edge", tools: "creative-edge", process: "creative-edge", pricing: "creative-edge", clients: "clients", faq: "clients", contact: "contact" };
    const update = () => {
      let current = "home";
      for (const id of Object.keys(map)) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = map[id];
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  const isActive = (n: (typeof nav)[number]) =>
    pathname === "/" ? n.section === section
      : pathname === n.to || pathname.startsWith(`${n.to}/`) || (n.to === "/projects" && pathname.startsWith("/work/"));

  const links = nav.map((n) => (
    <li key={n.label}>
      <Link to={n.to} className={isActive(n) ? "is-active" : ""} aria-current={isActive(n) ? "true" : undefined}
        onClick={() => { setOpen(false); if (n.to === `${pathname}${hash}`) document.getElementById(hash.slice(1))?.scrollIntoView(); }}>
        <n.icon aria-hidden="true" />{n.label}
      </Link>
    </li>
  ));

  return (
    <div className="hp" ref={root}>
      <a className="hp-skip" href="#main">Skip to content</a>
      <header className="hp-topbar">
        <Link to="/" className="hp-logo"><Mark />{profile.brand}</Link>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="hp-menu" onClick={() => setOpen(!open)}><i /><i /><i /></button>
        <nav id="hp-menu" aria-label="Main" className={open ? "is-open" : ""}>
          <ul>{links}</ul>
          <TopRated />
          <Button href={profile.calendly}>Book a call</Button>
        </nav>
      </header>
      <div className="hp-disc" aria-hidden="true" />
      <div className="hp-frame">
        <div className="hp-topline" aria-hidden="true"><Star /><Star /><Star /></div>
        <div className="hp-rail">
          <aside className="hp-side">
            <div className="hp-card">
              <div className="hp-banner"><Mark /></div>
              <Link to="/" className="hp-face" aria-label="Home"><img src={profile.portrait} width="640" height="640" alt={`Portrait of ${profile.name}`} /></Link>
              <p className="hp-name">{profile.name}</p>
              <Socials />
            </div>
            <nav aria-label="Main"><ul>{links}</ul></nav>
            <TopRated />
          </aside>
        </div>
        <div className="hp-body">
          <main id="main">{children}</main>
          <Divider />
          <footer className="hp-footer">
            <div className="hp-footcard">
              <div className="hp-face hp-footface"><img src={profile.portrait} width="640" height="640" loading="lazy" alt="" /></div>
              <p className="hp-name"><Txt text={profile.name} m="footname" /></p>
              <Socials />
              <div className="hp-footcols">
                {footerLinks.map((g, i) => (
                  <div key={g.title} className="hp-footcol">
                    {i > 0 && <i className="hp-footline" />}
                    <div>
                      <p className="hp-foothead">{g.title}</p>
                      <ul>{g.links.map((l) => <li key={l.label}><Link className="hp-link" to={l.to}><Txt text={l.label} roll /></Link></li>)}</ul>
                    </div>
                  </div>
                ))}
              </div>
              <p className="hp-copy">© {new Date().getFullYear()} {profile.brand}. All rights reserved.</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};
export default Shell;
