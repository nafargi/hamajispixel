// Services, case studies and the connect page.
import { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { Compass, Lightbulb, Mail, PackageCheck, PenTool, Phone } from "lucide-react";
import { cases } from "./cases";
import { included, plans, profile, services, socials, steps } from "./data";
import { CaseCard, Contact, ContactForm, LogoRow } from "./blocks";
import { Missing } from "./Pages";
import { Arrow, Button, Divider, Section, Tag, Txt, usePage } from "./ui";
import Shell from "./Shell";

export const Head = ({ tag, title, lead, children }: { tag: string; title: string; lead: string; children: ReactNode }) => (
  <section className="hp-hero is-short is-head">
    <div className="hp-glow" aria-hidden="true" />
    <div className="hp-headrow">
      <div><Tag text={tag} load /><h1><Txt text={title} m="hero" /></h1><p className="hp-lead"><Txt text={lead} m="lead" /></p></div>
      <div className="hp-actions">{children}</div>
    </div>
  </section>
);

const Points = ({ items }: { items: string[] }) => <ul className="hp-points">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

const stepIcons = [Lightbulb, Compass, PenTool, PackageCheck];

export const ServicesPage = () => {
  usePage("Services");
  return (
    <Shell>
      <Head tag="My Services" title="Building Brands That Inspire Trust" lead="Brand identity, marketing design, product design and frontend, all from one person.">
        <Button href={profile.calendly}>Book a call</Button>
      </Head>
      <Divider />
      <section className="hp-section hp-servicelist">
        <h2 className="hp-sr">Services</h2>
        {services.map((s) => (
          <Link key={s.id} to={`/services/${s.id}`} className="hp-servicecard">
            <span className="hp-servicetext"><h3>{s.title}</h3><p>{s.body}</p><Points items={s.points} /><span className="hp-textlink">Explore more<Arrow /></span></span>
            <span className="hp-serviceimg"><img src={s.image} width="1400" height="788" loading="lazy" alt="" /></span>
          </Link>
        ))}
      </section>
      <Section label="Working Process" title="My Step-by-Step Process">
        <ol className="hp-steps">
          {steps.map((s, i) => { const Icon = stepIcons[i]; return <li key={s.title}><div><Icon aria-hidden="true" /><span><h3>{s.title}</h3><p>{s.body}</p></span></div></li>; })}
        </ol>
      </Section>
      <Section label="Pricing Plan" title="Pricing for Every Need">
        <div className="hp-plangrid">
          {plans.map((p) => (
            <div key={p.tab} className="hp-plan">
              <div className="hp-plantop"><h3>{p.title}</h3><p className="hp-price"><strong>{p.price}</strong> / project</p><p>{p.body}</p></div>
              <h4>Every project includes:</h4><Points items={included} />
              <Button to="/contact">Get Started</Button>
            </div>
          ))}
        </div>
        <div className="hp-custom"><div><h3>Need something different?</h3><p>Every brand is unique. Tell me what you need and we can plan it together.</p></div><Button href={profile.calendly} light>Book a Call</Button></div>
      </Section>
      <Contact />
    </Shell>
  );
};

export const ServiceDetail = () => {
  const { id } = useParams();
  const s = services.find((x) => x.id === id);
  usePage(s?.title ?? "Page not found");
  if (!s) return <Missing />;
  return (
    <Shell key={s.id}>
      <section className="hp-hero is-short is-split">
        <div className="hp-glow" aria-hidden="true" />
        <div><Tag text="Service" load /><h1><Txt text={s.title} m="hero" /></h1><p className="hp-lead"><Txt text={s.body} m="lead" /></p><div className="hp-actions"><Button to="/services">See all services</Button></div></div>
        <img src={s.image} width="1400" height="788" alt="" />
      </section>
      <Divider />
      <section className="hp-section hp-article">
        <div className="hp-prose"><h2>Description</h2>{s.description.map((x) => <p key={x}>{x}</p>)}</div>
        <div className="hp-prose"><h2>How It Works</h2><ul className="hp-points">{s.process.map(([a, b]) => <li key={a}><strong>{a}.</strong> {b}</li>)}</ul></div>
        <div className="hp-prose hp-rows">
          <img src={s.second} width="1400" height="788" loading="lazy" alt="" /><p>{s.more[0]}</p>
          <p>{s.more[1]}</p><img src={s.third} width="1400" height="788" loading="lazy" alt="" />
        </div>
        <div className="hp-prose"><h2>What's Included</h2><Points items={s.points} /></div>
      </section>
      {s.campaigns.length > 0 && (
        <Section label="Campaigns" title="Social Media Campaigns">
          <div className="hp-campaigns">
            {s.campaigns.map((c) => <figure key={c.name}><img src={c.image} width="1600" height="1200" loading="lazy" alt={c.alt} /><figcaption><h3>{c.name}</h3><p>{c.field}</p></figcaption></figure>)}
          </div>
        </Section>
      )}
      {s.cases.length > 0 && <Section label="Case Studies" title="See It in Real Work"><div className="hp-caselist">{s.cases.map((c) => <CaseCard key={c.id} c={c} />)}</div></Section>}
      <Contact />
    </Shell>
  );
};

export const CaseStudies = () => {
  usePage("Case studies");
  return (
    <Shell>
      <Head tag="Case Studies" title="Recent Case Studies" lead="The idea, the mark and the system behind each brand, and how it looks in real life.">
        <Button href="https://www.behance.net/nafargi">See my Behance</Button>
      </Head>
      <Divider />
      <section className="hp-section hp-caselist"><h2 className="hp-sr">Case studies</h2>{cases.map((c) => <CaseCard key={c.id} c={c} />)}</section>
      <Contact />
    </Shell>
  );
};

export const CaseDetail = () => {
  const { id } = useParams();
  const i = cases.findIndex((x) => x.id === id);
  const c = cases[i];
  usePage(c?.name ?? "Page not found");
  if (!c) return <Missing />;
  const next = cases[(i + 1) % cases.length];
  const [cover, second, ...rest] = c.images;
  return (
    <Shell key={c.id}>
      <section className="hp-hero is-short is-split">
        <div className="hp-glow" aria-hidden="true" />
        <div><Tag text="Case Study" load /><h1><Txt text={c.title} m="hero" /></h1><p className="hp-lead"><Txt text={c.summary} m="lead" /></p><div className="hp-actions"><Button to="/case-studies">See all case studies</Button></div></div>
        <img src={cover.src} width="1400" height="788" alt={cover.alt} />
      </section>
      <Divider />
      <section className="hp-section hp-casegrid">
        <div className="hp-article">
          <div className="hp-prose"><h2>Introduction</h2><p>{c.intro}</p></div>
          <div className="hp-prose"><h2>The Idea</h2><Points items={c.idea} /></div>
          <div className="hp-prose"><h2>The Mark</h2><p>{c.mark}</p><img src={second.src} width="1400" height="788" loading="lazy" alt={second.alt} /></div>
          <div className="hp-prose"><h2>What I Crafted</h2><Points items={c.system} />{rest.length > 0 && <div className="hp-shots">{rest.map((x) => <img key={x.src} src={x.src} width="1400" height="788" loading="lazy" alt={x.alt} />)}</div>}</div>
        </div>
        <aside className="hp-info">
          <dl>
            <div><dt>Client</dt><dd>{c.name}</dd></div>
            <div><dt>Category</dt><dd>{c.tag}</dd></div>
            <div><dt>Year</dt><dd>{c.year}</dd></div>
            <div><dt>Services</dt><dd>{c.services.map((x) => <span key={x} className="hp-chip">{x}</span>)}</dd></div>
          </dl>
          <Button href={c.behance}>View on Behance</Button>
        </aside>
      </section>
      <Divider />
      <section className="hp-section hp-detail">
        <Link className="hp-next" to={`/case-studies/${next.id}`}><span>Next case study<strong>{next.name}</strong></span><Arrow /><img src={next.images[0].src} width="1400" height="788" loading="lazy" alt="" /></Link>
      </section>
      <Contact />
    </Shell>
  );
};

const upwork = socials.find((x) => x.label === "Upwork")!.href;
export const ConnectPage = () => {
  usePage("Connect");
  return (
    <Shell>
      <Head tag="Connect Me" title="Let's Build Something Together" lead="Start a project, ask a question, or just say hello.">
        <Button to="/#about">Learn More</Button>
      </Head>
      <Divider />
      <section className="hp-section">
        <div className="hp-connect">
          <div>
            <h2>Tell Me About Your Project</h2>
            <ul className="hp-arrows">
              <li><Arrow />Most projects take 1 to 3 weeks.</li>
              <li><Arrow />Full refund if you don't love phase one.</li>
              <li><Arrow />I help you apply the brand after delivery.</li>
            </ul>
            <div className="hp-photo"><img src={profile.portraitLarge} width="1100" height="1100" loading="lazy" alt={`Portrait of ${profile.name}`} /></div>
          </div>
          <ContactForm phone />
        </div>
      </section>
      <section className="hp-section hp-connectlogos"><h2 className="hp-sr">Brands I've designed for</h2><LogoRow /></section>
      <Divider />
      <section className="hp-section">
        <h2 className="hp-sr">Other ways to reach me</h2>
        <div className="hp-reach">
          <a href={`mailto:${profile.email}`}><Mail aria-hidden="true" /><span><strong>Email Address</strong>{profile.email}</span></a>
          <a href={profile.calendly} target="_blank" rel="noopener noreferrer"><Phone aria-hidden="true" /><span><strong>Book a Call</strong>Free, 15 minutes</span></a>
          <a href={upwork} target="_blank" rel="noopener noreferrer"><PackageCheck aria-hidden="true" /><span><strong>Hire on Upwork</strong>Top Rated profile</span></a>
        </div>
      </section>
    </Shell>
  );
};
