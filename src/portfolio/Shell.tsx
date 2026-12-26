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
    const map: Record<string, string> = { home: "home", brands: "home", about: "about", services: "services", projects: "projects", guarantee: "projects", tools: "projects", process: "projects", pricing: "projects", clients: "clients", faq: "faq", contact: "contact" };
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

  const isActive = (to: string) =>
    pathname === "/" ? to === `/#${section}` || (to === "/projects" && section === "projects")
      : to === pathname || (to === "/projects" && pathname.startsWith("/work/")) || (to === "/#contact" && pathname === "/contact");

  const links = nav.map((n) => (
    <li key={n.label}>
      <Link to={n.to} className={isActive(n.to) ? "is-active" : ""} aria-current={isActive(n.to) ? "true" : undefined}
        onClick={() => { setOpen(false); if (n.to === `${pathname}${hash}`) document.getElementById(hash.slice(1))?.scrollIntoView(); }}>
        {n.label}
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
