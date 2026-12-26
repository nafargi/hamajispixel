import { Link, useParams } from "react-router-dom";
import { caseStudies, profile, projects } from "./data";
import { Contact, ProjectStack } from "./blocks";
import { Arrow, Button, Divider, Section, Tag, Txt, usePage } from "./ui";
import Shell from "./Shell";

export const Projects = () => {
  usePage("Projects");
  return (
    <Shell>
      <section className="hp-hero is-short">
        <div className="hp-glow" aria-hidden="true" />
        <Tag text="Projects" load />
        <h1><Txt text="Brands, start to finish" m="hero" /></h1>
        <p className="hp-lead"><Txt text="New work first, then six full case studies with their complete brand guidelines." m="lead" /></p>
      </section>
      <Section label="New work" title="Latest projects"><ProjectStack /></Section>
      <Section label="Case studies" title="Full brand guidelines">
        <ul className="hp-cases">
          {caseStudies.map((c) => (
            <li key={c.id}>
              <Link to={`/brand/${c.id}`}>
                <img src={c.image} width="1000" height="566" loading="lazy" alt="" />
                <div><h3>{c.name}</h3><p>{c.tag}</p></div><Arrow />
              </Link>
            </li>
          ))}
        </ul>
        <div className="hp-more"><Button to="/logos">Open the logo archive</Button></div>
      </Section>
      <Contact />
    </Shell>
  );
};

export const ProjectDetail = () => {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  const p = projects[index];
  usePage(p?.name ?? "Page not found");
  if (!p) return <Missing />;
  const next = projects[(index + 1) % projects.length];
  const info = [["Client", p.name], ["Work", p.tags.join(", ")], ["Role", p.role], ["Timeline", p.timeline], ["Tools", p.tools]].filter(([, v]) => v);
  return (
    <Shell key={p.id}>
      <section className="hp-hero is-short is-project">
        <div className="hp-glow" aria-hidden="true" />
        <div>
          <Tag text="Project" load />
          <h1><Txt text={p.name} m="hero" /></h1>
          <p className="hp-lead"><Txt text={p.summary} m="lead" /></p>
          {p.link && <div className="hp-actions"><Button href={p.link}>Visit the site</Button></div>}
        </div>
        <dl>{info.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </section>
      <Divider />
      <section className="hp-section hp-detail">
        <img src={p.image} srcSet={`${p.imageSmall} 800w, ${p.image} 1600w`} sizes="(max-width: 991px) 94vw, 944px" width="1600" height="906" alt={p.alt} />
        {p.sections?.map((s) => <div key={s.title}><h2>{s.title}</h2><p>{s.body}</p></div>)}
        {p.gallery?.map((g) => <img key={g.src} src={g.src} alt={g.alt} loading="lazy" />)}
        <Link className="hp-next" to={`/work/${next.id}`}>
          <span>Next project<strong>{next.name}</strong></span><Arrow />
          <img src={next.imageSmall} width="800" height="453" loading="lazy" alt="" />
        </Link>
      </section>
      <Contact />
    </Shell>
  );
};

export const ContactPage = () => {
  usePage("Contact");
  return <Shell><div className="hp-contactpage"><h1 className="hp-sr">Contact {profile.name}</h1><Contact /></div></Shell>;
};

export const Missing = () => {
  usePage("Page not found");
  return (
    <Shell>
      <section className="hp-hero is-short">
        <div className="hp-glow" aria-hidden="true" />
        <Tag text="404" load />
        <h1><Txt text="This page isn't here" m="hero" /></h1>
        <p className="hp-lead"><Txt text="The link may be old, or the address may have a typo." m="lead" /></p>
        <div className="hp-actions"><Button to="/">Go to the home page</Button><Button to="/projects" light>View projects</Button></div>
      </section>
    </Shell>
  );
};
