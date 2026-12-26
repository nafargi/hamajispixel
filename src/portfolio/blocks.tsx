import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { budgets, profile, projects, Project } from "./data";
import { Arrow, Button, Section } from "./ui";

export const ProjectCard = ({ p }: { p: Project }) => (
  <div className="hp-item">
  <Link to={`/work/${p.id}`} className="hp-work">
    <img src={p.image} srcSet={`${p.imageSmall} 800w, ${p.image} 1600w`} sizes="(max-width: 991px) 94vw, 944px" width="1600" height="906" loading="lazy" alt={p.alt} />
    <div className="hp-workbar">
      <div>
        <h3>{p.name}</h3>
        <ul>{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <span className="hp-go"><Arrow /></span>
    </div>
  </Link>
  </div>
);

export const ProjectStack = () => <div className="hp-stack">{projects.map((p) => <ProjectCard key={p.id} p={p} />)}</div>;

export const Contact = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };
  return (
    <Section id="contact" label="Contact Me" title="Let's work together">
      <form className="hp-form" onSubmit={submit}>
        <label className="hp-field">Name<input name="name" autoComplete="name" required /></label>
        <label className="hp-field">Email<input name="email" type="email" autoComplete="email" required /></label>
        <label className="hp-field">What do you need?<textarea name="message" rows={4} required /></label>
        <fieldset className="hp-field">
          <legend>Budget</legend>
          {budgets.map((b) => <label key={b}><input type="radio" name="budget" value={b} defaultChecked={b === budgets[1]} /><span>{b}</span></label>)}
        </fieldset>
        <div className="hp-formend hp-field">
          <p role="status">
            {status === "sent" && "Your message was sent. I'll reply by email."}
            {status === "error" && <>Your message wasn't sent. Please try again, or email <a href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
          </p>
          <Button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending" : "Send message"}</Button>
        </div>
      </form>
      <p className="hp-callnote">Prefer to talk? <a href={profile.calendly} target="_blank" rel="noopener noreferrer">Book a free 15-minute call</a></p>
    </Section>
  );
};
