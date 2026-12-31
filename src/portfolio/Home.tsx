import { KeyboardEvent, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { shot } from "./cases";
import { about, facts, faqs, included, plans, profile, reasons, reviews, services, stages, tools } from "./data";
import { Contact, LogoRow, ProjectStack } from "./blocks";
import { usePanel } from "./motion";
import { Arrow, Button, Counter, Divider, Mark, Section, Tag, Txt, usePage } from "./ui";
import Reviews, { Face } from "./Reviews";
import Shell from "./Shell";

// Small stars at the foot of the hero, always in the same places.
const sky = Array.from({ length: 110 }, (_, i) => ({ x: (i * 137.5) % 985, y: 8 + ((i * 61.8) % 66), r: 0.5 + (i % 4) * 0.25, o: 0.2 + (i % 5) * 0.13 }));

// One photo per client, even when a client left two reviews.
const people = reviews.filter((r, i) => reviews.findIndex((x) => x.name === r.name) === i);

const Hero = () => (
  <section id="home" className="hp-hero">
    <div className="hp-glow" aria-hidden="true" />
    <svg className="hp-sky" viewBox="0 0 985 80" preserveAspectRatio="xMidYMax slice" aria-hidden="true">{sky.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#ffc9a8" opacity={s.o} />)}</svg>
    <svg className="hp-shape" viewBox="-80 -80 160 160" aria-hidden="true">
      <defs><linearGradient id="hp-metal" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4a4b4e" /><stop offset="1" stopColor="#1d1e20" /></linearGradient></defs>
      {[0, 45, 90, 135].map((a) => <rect key={a} x="-15" y="-78" width="30" height="156" rx="9" fill="url(#hp-metal)" transform={`rotate(${a - 22})`} />)}
    </svg>
    <div className="hp-heromain">
      <div>
        <Tag text="Available for new projects" load />
        <h1><Txt text="Hey, I'm Nafargi, a Brand Identity Designer" m="hero" /></h1>
        <p className="hp-lead"><Txt text="Custom identity and packaging design that tells your story through bold visuals and clear strategy." m="lead" /></p>
        <div className="hp-actions">
          <Button to="/projects">View Portfolio</Button>
          <Button href="https://www.behance.net/nafargi" light>See my Behance</Button>
        </div>
        <div className="hp-trust">
          <span aria-hidden="true">{people.map((r) => <Face key={r.id} r={r} alt="" />)}<b>20+</b></span>
          <p>Logos and identities for 20+ brands.</p>
        </div>
      </div>
      <div className="hp-mouse" aria-hidden="true">
        <svg className="hp-mousepoint" viewBox="0 0 18 18"><circle cx="9" cy="9" r="6" fill="currentColor" /><circle cx="9" cy="9" r="8.700" fill="none" stroke="currentColor" strokeWidth=".5" /></svg>
        <i className="hp-mouseline" />
        <svg className="hp-mouseicon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="5" y="2" width="14" height="20" rx="7" /><path d="M12 6v5" strokeLinecap="round" /></svg>
      </div>
    </div>
    <img className="hp-heroportrait" src={profile.portrait} srcSet={`${profile.portrait} 640w, ${profile.portraitLarge} 1100w`} sizes="94vw" width="640" height="640" alt={`Portrait of ${profile.name}`} />
    <a className="hp-call" href={profile.calendly} target="_blank" rel="noopener noreferrer">
      <span className="hp-callart"><span><Mark /></span></span>
      <span className="hp-calltext"><span>Book a 15-min Call</span><i><Arrow /></i></span>
    </a>
  </section>
);

// One service is open at a time. Its picture fills the right side.
const Services = () => {
  const [open, setOpen] = useState(0);
  return (
    <div className="hp-services">
      <ul>
        {services.map((s, i) => (
          <li key={s.id} className={`hp-service${i === open ? " is-open" : ""}`}>
            <h3><button type="button" aria-expanded={i === open} aria-controls={`service-${i}`} onClick={() => setOpen(i)}>{s.title}<i><Arrow /></i></button></h3>
            <div id={`service-${i}`} className="hp-drawer"><div>
              <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <Link to={`/services/${s.id}`} className="hp-textlink" aria-label={`Explore ${s.title}`}>Explore more<Arrow /></Link>
            </div></div>
          </li>
        ))}
      </ul>
      <div className="hp-servicepic" aria-hidden="true">{services.map((s, i) => <img key={s.id} src={s.image} alt="" loading="lazy" className={i === open ? "is-on" : ""} />)}</div>
    </div>
  );
};

const CreativeEdge = () => (
  <div className="hp-edge">
    <div className="hp-edgepic"><div><img src={shot("open_session-2")} width="1400" height="788" loading="lazy" alt="Open Session symbol in raised color on dark leather" /></div></div>
    <ul>
      {services.map((e) => (
        <li key={e.title}><h3>{e.title}</h3><p>{e.body}</p><ul>{e.points.map((c) => <li key={c} className="hp-chip">{c}</li>)}</ul></li>
      ))}
    </ul>
  </div>
);

const Question = ({ f, n }: { f: (typeof faqs)[number]; n: number }) => {
  const { ref, open, toggle } = usePanel();
  return (
    <div className="hp-faqitem">
      <h3><button type="button" aria-expanded={open} aria-controls={`answer-${n}`} onClick={toggle}><span aria-hidden="true">Q{n}</span><span className="hp-ask">{f.q}</span></button></h3>
      <div ref={ref} id={`answer-${n}`} className={`hp-panel${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="hp-reply"><p className="hp-bubble">{f.a}</p><span className="hp-ans" aria-hidden="true">Ans</span></div>
      </div>
    </div>
  );
};

const Pricing = () => {
  const [active, setActive] = useState(1);
  const plan = plans[active];
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const next = (active + step + plans.length) % plans.length;
    setActive(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };
  return (
    <div className="hp-pricing">
      <div className="hp-tabs" role="tablist" aria-label="Budget" onKeyDown={keys}>
        {plans.map((p, i) => <button key={p.tab} type="button" role="tab" id={`tab-${i}`} aria-controls="plan" aria-selected={i === active} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>{p.tab}</button>)}
      </div>
      <div className="hp-plans">
        <div className="hp-plan" key={active} role="tabpanel" id="plan" aria-labelledby={`tab-${active}`}>
          <div className="hp-plantop">
            <h3>{plan.title}</h3>
            <p>{plan.body}</p>
            <p className="hp-price"><strong>{plan.price}</strong> / project</p>
          </div>
          <h4>Every project includes:</h4>
          <ul>{included.map((x) => <li key={x}>{x}</li>)}</ul>
          <Button href={profile.calendly}>Get Started</Button>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  usePage();
  return (
    <Shell>
      <Hero />

      <section id="brands" className="hp-section hp-brands">
        <h2><Txt text="Brands I've Designed For" m="heading" /></h2>
        <LogoRow />
      </section>

      <Divider />
      <section id="about" className="hp-section">
        <div className="hp-about"><Tag text="About Me" /><h2 className="hp-lit"><Txt text={about} m="lit" /></h2></div>
        <ul className="hp-facts">
          {facts.map((f) => <li key={f.label}><i className="hp-factline" /><div><Counter value={f.value} /><p>{f.label}</p></div></li>)}
        </ul>
      </section>

      <Section id="services" label="My Services" title="My Creative Services">
        <Services />
        <div className="hp-more"><Button to="/services">See all services</Button></div>
      </Section>

      <Section id="projects" label="Featured Projects" title="Selected Work">
        <ProjectStack />
      </Section>

      <Section id="guarantee" label="Why Choose Me" title="The Risk Is Mine">
        <div className="hp-reasons">
          {reasons.map((r, i) => (
            <div key={r.title} className="hp-reason">
              <div className="hp-reasontop"><span>/0{i + 1}</span><span className="hp-thumb"><img src={r.image} loading="lazy" alt="" /></span></div>
              <i className="hp-rule"><b /></i>
              <div><h3>{r.title}</h3><p>{r.body}</p></div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="creative-edge" label="Creative Edge" title="Creative Talent Showcase"><CreativeEdge /></Section>

      <Section id="tools" label="My Skills" title="Tools & Skills">
        <ul className="hp-skills">
          {tools.map((t) => (
            <li key={t.name} className="hp-skill">
              <i className="hp-level" data-level={t.level} style={{ height: `${t.level}%` }} />
              <b aria-hidden="true">{t.short}</b><Counter value={`${t.level}%`} small /><p>{t.name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="process" label="Process" title="How I Work">
        <div className="hp-journey">
          <div className="hp-path" aria-hidden="true">
            <svg viewBox="0 0 944 287" fill="none"><path d="M0 227c60 38 120 58 172 58 33 0 56-7 76-23 24-18 32-40 82-57 70-23 110 10 170 5 40-4 50-14 63-25 47-40 77-125 157-145 40-10 70-10 98-19 42-13 82-17 126-19" stroke="#c3c3c3" strokeWidth="3" /></svg>
            <i className="hp-cover" />
            {stages.map((s) => <span key={s.title} className="hp-point"><b /></span>)}
          </div>
          <ol>{stages.map((s) => <li key={s.title} className="hp-stage"><p className="hp-when">{s.when}</p><h3>{s.title}</h3><p>{s.body}</p></li>)}</ol>
        </div>
      </Section>

      <Section id="pricing" label="Pricing" title="My Pricing"><Pricing /></Section>
      <Section id="clients" label="Testimonials" title="In Their Own Words"><Reviews /></Section>
      <Section id="faq" label="FAQ" title="Frequently Asked Questions">
        <div className="hp-faq">{faqs.map((f, i) => <Question key={f.q} f={f} n={i + 1} />)}</div>
      </Section>
      <Contact />
    </Shell>
  );
};
export default Home;
