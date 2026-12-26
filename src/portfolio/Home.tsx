import { KeyboardEvent, useRef, useState } from "react";
import { about, clientLogos, clients, facts, faqs, included, plans, profile, reasons, services, stages, tools } from "./data";
import { Contact, ProjectStack } from "./blocks";
import { useActiveClient, usePanel } from "./motion";
import { Arrow, Button, Counter, Divider, Mark, Section, Tag, Txt, usePage } from "./ui";
import Shell from "./Shell";

// Small stars at the foot of the hero, always in the same places.
const sky = Array.from({ length: 110 }, (_, i) => ({ x: (i * 137.5) % 985, y: 8 + ((i * 61.8) % 66), r: 0.5 + (i % 4) * 0.25, o: 0.2 + (i % 5) * 0.13 }));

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
          <span aria-hidden="true">{clients.slice(0, 4).map((c) => <img key={c.name} src={c.image} alt="" />)}<b>20+</b></span>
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

const Service = ({ s, n }: { s: (typeof services)[number]; n: number }) => {
  const { ref, open, toggle } = usePanel("service");
  return (
    <div className="hp-service" onClick={toggle}>
      <h3><button type="button" aria-expanded={open} aria-controls={`service-${n}`} onClick={(e) => { e.stopPropagation(); toggle(); }}><span>({String(n).padStart(2, "0")})</span>{s.title}</button></h3>
      <div ref={ref} id={`service-${n}`} className={`hp-panel${open ? " is-open" : ""}`} aria-hidden={!open}>
        <div className="hp-servicein"><img src={s.image} width="800" height="453" loading="lazy" alt="" /><p><Txt text={s.body} m="body" /></p></div>
      </div>
    </div>
  );
};

const Question = ({ f, n }: { f: (typeof faqs)[number]; n: number }) => {
  const { ref, open, toggle } = usePanel("answer");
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

const Clients = () => {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  useActiveClient(list, active);
  const move = (by: number) => setActive((a) => (a + by + clients.length) % clients.length);
  return (
    <>
      <div className="hp-wave">
        <svg viewBox="0 0 985 240" fill="none" aria-hidden="true"><path d="M0 44C30 22 58 9 85 9c40 0 63 31 63 76 2 35 0 60 0 80 4 40 37 68 77 68 40-1 83-23 83-68 0-35-16-65-16-103 4-37 30-59 61-59 32 0 62 22 63 57 2 30-1 50 1 75 8 30 38 48 71 48 37 0 64-23 67-73 1-30 1-50 10-65 13-27 37-40 65-40 35 0 76 30 76 75-2 35-11 60-11 95 5 37 33 60 62 60 33 0 60-25 60-65-3-35-18-55-18-90 4-45 36-69 73-69 38 0 69 34 69 74 0 20-3 35 4 50 10 17 25 28 40 35" stroke="#fff" strokeOpacity=".6" strokeWidth="1.500" strokeDasharray="5 5" /></svg>
        <ul ref={list}>
          {clients.map((c, i) => <li key={c.name}><button type="button" aria-label={c.name} aria-pressed={i === active} onClick={() => setActive(i)}><img src={c.image} alt="" loading="lazy" /></button></li>)}
        </ul>
      </div>
      <div className="hp-slider">
        <button type="button" aria-label="Previous client" onClick={() => move(-1)}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m10 2-5 6 5 6" /></svg></button>
        <div aria-live="polite"><div key={active} className="hp-slide"><p>{clients[active].text}</p><p>{clients[active].name}</p></div></div>
        <button type="button" aria-label="Next client" onClick={() => move(1)}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m6 2 5 6-5 6" /></svg></button>
      </div>
    </>
  );
};

const Home = () => {
  usePage();
  return (
    <Shell>
      <Hero />

      <section id="brands" className="hp-section hp-brands">
        <h2><Txt text="Brands I've Designed For" m="heading" /></h2>
        <div className="hp-marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {clientLogos.map((l) => <li key={l.id}><img src={l.src} alt={copy === 0 ? l.name : ""} className={l.symbol ? "is-symbol" : ""} /></li>)}
            </ul>
          ))}
        </div>
      </section>

      <Divider />
      <section id="about" className="hp-section">
        <div className="hp-about"><Tag text="About Me" /><h2 className="hp-lit"><Txt text={about} m="lit" /></h2></div>
        <ul className="hp-facts">
          {facts.map((f) => <li key={f.label}><i className="hp-factline" /><div><Counter value={f.value} /><p>{f.label}</p></div></li>)}
        </ul>
      </section>

      <Section id="services" label="My Services" title="My Creative Services">
        <div className="hp-services">{services.map((s, i) => <Service key={s.title} s={s} n={i + 1} />)}</div>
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
      <Section id="clients" label="Clients" title="Clients & Their Brands"><Clients /></Section>
      <Section id="faq" label="FAQ" title="Frequently Asked Questions">
        <div className="hp-faq">{faqs.map((f, i) => <Question key={f.q} f={f} n={i + 1} />)}</div>
      </Section>
      <Contact />
    </Shell>
  );
};
export default Home;
