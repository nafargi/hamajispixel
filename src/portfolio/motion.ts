// Every movement on the portfolio pages. Durations, eases, staggers and scroll points are kept in one place.
import { RefObject, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ duration: 0.5, ease: "power1.out" });

export const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const chars = (el: Element | Element[], mask = true) =>
  new SplitText(el, { type: "words,chars", charsClass: "ch", aria: "none", ...(mask ? { mask: "chars" as const } : {}) }).chars;

// Letters roll out of the button and back in, the arrow leaves at the top right, a new color rises from below.
const buttonHover = (el: Element) => {
  const light = el.classList.contains("is-light");
  const color = light ? "#ffffff" : "#c93d1d";
  const letters = chars(el.querySelector("[data-roll]")!);
  const icon = el.querySelector("svg");
  const later = { immediateRender: false };
  return gsap.timeline({ paused: true })
    .fromTo(letters, { y: 0 }, { y: 40, duration: 0.3, ease: "power3.in", stagger: { amount: 0.3 } }, 0)
    .fromTo(letters, { y: 40 }, { y: 0, color, duration: 0.3, stagger: { amount: 0.3 }, ...later }, 0.3)
    .fromTo(icon, { x: 0, y: 0 }, { x: 20, y: -15, duration: 0.3, ease: light ? "power1.out" : "power1.in" }, 0)
    .fromTo(icon, { x: -20, y: 15 }, { x: 0, y: 0, color, duration: 0.3, ...later }, 0.3)
    .fromTo(el.querySelector("i"), { opacity: 0, yPercent: 100 }, { opacity: 1, yPercent: 0, ease: light ? "power1.out" : "power1.in" }, 0);
};

const linkHover = (el: Element) => {
  const letters = chars(el.querySelector("[data-roll]")!);
  return gsap.timeline({ paused: true })
    .fromTo(letters, { y: 0 }, { y: 20, duration: 0.3, ease: "power1.in", stagger: { amount: 0.3 } }, 0)
    .fromTo(letters, { y: -20 }, { y: 0, duration: 0.3, stagger: { amount: 0.3 }, immediateRender: false }, 0.3);
};

export const useMotion = (root: RefObject<HTMLElement>) => {
  useLayoutEffect(() => {
    if (!root.current || calm()) return;
    const stop = new AbortController();
    const all = (sel: string, from: Element = root.current!) => Array.from(from.querySelectorAll<HTMLElement>(sel));
    // Runs `fn` for each match, so sections missing from a page are simply skipped.
    const on = (sel: string, fn: (el: HTMLElement) => void) => all(sel).forEach(fn);
    const loop = { repeat: -1 };

    const ctx = gsap.context(() => {
      /* Page load */
      on(".hp-card", (el) => gsap.from(el, { y: -67, rotationX: 50, duration: 1 }));
      const items = all(".hp-side nav li");
      if (items.length) gsap.from(items, { x: -30, rotationY: -41, duration: 1, delay: 0.2, stagger: { amount: 0.7 } });
      on("[data-m=tagload]", (el) => gsap.from(chars(el, false), { opacity: 0, stagger: 0.05 }));
      on("[data-m=hero]", (el) => gsap.from(chars(el), { opacity: 0, y: 50, scale: 0.5, rotation: 50, stagger: { each: 0.02, from: "center" } }));
      on("[data-m=lead]", (el) => gsap.from(chars(el), { opacity: 0, y: 26, stagger: { amount: 0.3, from: "center" } }));
      on("[data-m=heading]", (el) => gsap.from(chars(el), { opacity: 0, scale: 0.9, delay: 0.2, stagger: { each: 0.02, from: "center" } }));
      on(".hp-hero .hp-actions", (el) => gsap.from(el, { opacity: 0, y: 100, duration: 1 }));
      on(".hp-trust", (el) => gsap.from(el, { opacity: 0, y: 100, duration: 1, delay: 0.2 }));
      on(".hp-call", (el) => gsap.from(el, { opacity: 0, scale: 0.8, duration: 1, delay: 0.2 }));
      on(".hp-disc", (el) => gsap.from(el, { opacity: 0, scale: 1.3, duration: 1 }));
      on(".hp-glow", (el) => gsap.from(el, { opacity: 0, y: 30, duration: 1 }));
      on(".hp-heroportrait", (el) => gsap.from(el, { opacity: 0, xPercent: 100, duration: 1 }));

      /* Endless loops */
      on(".hp-dot", (el) => gsap.from(el, { scale: 0.5, duration: 1, ...loop }));
      on(".hp-shape", (el) => gsap.to(el, { rotation: 360, duration: 60, ease: "none", ...loop }));
      on(".hp-mousepoint", (el) => gsap.from(el, { scale: 0.8, duration: 2, ease: "none", ...loop }));
      on(".hp-mouseline", (el) => gsap.fromTo(el, { height: 0 }, { height: 30, duration: 2, ease: "none", ...loop }));
      on(".hp-mouseicon", (el) => gsap.from(el, { y: -11, duration: 2, ease: "none", ...loop }));
      on(".hp-factline", (el) => gsap.to(el, { rotation: -380, duration: 20, ...loop }));
      on(".hp-point:first-of-type", (el) => gsap.fromTo(el, { scale: 1.1 }, { scale: 0.9, duration: 2, ...loop }));
      on(".hp-point b", (el) => gsap.from(el, { scale: 0.8, duration: 2, ...loop }));

      /* Section labels and titles */
      on("[data-m=tag]", (el) => gsap.from(chars(el, false), { opacity: 0, ease: "none", stagger: 0.04, scrollTrigger: { trigger: el.parentElement, start: "top bottom" } }));
      on("[data-m=title]", (el) => {
        const letters = chars(el);
        gsap.from(letters, { opacity: 0, scale: 0.8, skewX: 13, ease: "none", stagger: { each: 0.05, from: "center" }, scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom 60%", scrub: 0.8 } });
      });

      /* About */
      on("[data-m=lit]", (el) => gsap.fromTo(chars(el), { opacity: 0.5, color: "#9d9d9d" }, { opacity: 1, color: "#ffffff", stagger: 0.04, scrollTrigger: { trigger: el.closest("section"), start: "top bottom", end: "bottom 60%", scrub: 0.8 } }));
      on(".hp-counter", (el) => {
        const st = { trigger: el, start: "top bottom", end: "bottom 50%", toggleActions: "play none restart restart" };
        const [a, b] = [all(".is-down", el), all(".is-up", el)];
        const tl = gsap.timeline({ scrollTrigger: st });
        if (a.length) tl.fromTo(a, { yPercent: -90 }, { yPercent: 0, duration: 2, ease: "none" }, 0);
        if (b.length) tl.fromTo(b, { yPercent: 0 }, { yPercent: -90, duration: 2, ease: "none" }, 0);
      });

      /* Groups that rise one after another */
      const rise = (group: string, item: string) =>
        on(group, (el) => gsap.from(all(item, el), { opacity: 0, y: 100, ease: "none", stagger: { amount: 0.3 }, scrollTrigger: { trigger: el, start: "top bottom" } }));
      rise(".hp-services", ".hp-service");
      rise(".hp-skills", ".hp-skill");

      /* Projects tilt back while the next one covers them */
      on(".hp-item", (el) => gsap.fromTo(el, { scale: 1, rotationX: 0 }, { scale: 0.9, rotationX: -5, ease: "none", scrollTrigger: { trigger: el, start: "top 110%", end: "bottom top", scrub: 0.8 } }));

      on(".hp-reasons", (el) => gsap.from(all(".hp-reason", el), { opacity: 0, scale: 0.8, ease: "none", stagger: { amount: 0.3 }, scrollTrigger: { trigger: el, start: "top bottom" } }));

      on(".hp-skills", (el) => all(".hp-level", el).forEach((bar) =>
        gsap.fromTo(bar, { height: "0%" }, { height: `${bar.dataset.level}%`, duration: 3, ease: "elastic.out(0.3,0.3)", scrollTrigger: { trigger: el.closest("section"), start: "top 20%", end: "bottom 40%", toggleActions: "play none none restart" } })));

      /* The line is uncovered while each stage appears */
      on(".hp-journey", (el) => {
        const cover = el.querySelector(".hp-cover");
        const stage = all(".hp-stage", el);
        const tl = gsap.timeline({ scrollTrigger: { trigger: el.previousElementSibling ?? el, start: "top 20%", toggleActions: "play none none restart" } });
        tl.fromTo(cover, { xPercent: 0 }, { xPercent: 27, duration: 1 }, 0.2)
          .to(cover, { xPercent: 60, duration: 1, overwrite: "auto" }, 0.6)
          .to(cover, { xPercent: 100, duration: 1, overwrite: "auto" }, 1);
        [0.2, 0.8, 1.3].forEach((at, i) => tl.from(stage[i], { opacity: 0, ease: i ? "power1.out" : "none" }, at));
      });

      on(".hp-plans", (el) => gsap.from(el, { opacity: 0, yPercent: 20, duration: 1, delay: 0.2, scrollTrigger: { trigger: el.parentElement, start: "top bottom" } }));
      on(".hp-form", (el) => gsap.from(all(".hp-field", el), { opacity: 0, scaleY: 0.5, ease: "none", stagger: 0.3, scrollTrigger: { trigger: el, start: "top bottom" } }));

      on(".hp-footcard", (el) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top bottom" } });
        const find = (s: string) => all(s, el);
        tl.from(find(".hp-footface"), { scale: 0.5, ease: "none" }, 0)
          .from(chars(find("[data-m=footname]"), false), { opacity: 0, stagger: { amount: 0.2 } }, 0.2)
          .from(find(".hp-socials li"), { opacity: 0, scale: 0.8, stagger: { amount: 0.2 } }, 0.4)
          .from(find(".hp-foothead"), { opacity: 0 }, 0.9)
          .from(find(".hp-footline"), { scale: 0 }, 0.9)
          .from(find(".hp-link"), { opacity: 0, scale: 0.5, stagger: { amount: 0.2 } }, 0)
          .from(find(".hp-copy"), { opacity: 0, y: 24 }, 1);
      });
    }, root);

    /* Hover, built the first time each element is used */
    if (window.matchMedia("(hover: hover)").matches) {
      const hover = (sel: string, build: (el: Element) => gsap.core.Timeline) =>
        on(sel, (el) => {
          let tl: gsap.core.Timeline | undefined;
          el.addEventListener("mouseenter", () => { if (!tl) ctx.add(() => { tl = build(el); }); tl!.play(); }, { signal: stop.signal });
          el.addEventListener("mouseleave", () => tl?.reverse(), { signal: stop.signal });
        });
      hover(".hp-btn", buttonHover);
      hover(".hp-link", linkHover);
    }

    let alive = true;
    document.fonts?.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
    return () => { alive = false; stop.abort(); ctx.revert(); };
  }, [root]);
};

/* Open and close panels: services and questions */
type Panel = "service" | "answer";
export const usePanel = (kind: Panel) => {
  const ref = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>();
  const [open, setOpen] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    const ctx = gsap.context(() => {
      const refresh = () => ScrollTrigger.refresh();
      const t = gsap.timeline({ paused: true, onComplete: refresh, onReverseComplete: refresh });
      if (kind === "service") {
        t.fromTo(el, { height: 0 }, { height: "auto", ease: "power1.inOut" }, 0)
          .fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.1)
          .fromTo(chars(el.querySelector("[data-m=body]")!), { color: "#353131" }, { color: "#ffffff", duration: 0.3, stagger: { amount: 0.8 } }, 0.2);
      } else {
        t.fromTo(el, { height: 0 }, { height: "auto" }, 0.2)
          .fromTo(el, { opacity: 0 }, { opacity: 1 }, 0.2)
          .fromTo(el.querySelector(".hp-bubble"), { opacity: 0, x: 63, y: 50, scale: 0 }, { opacity: 1, x: 0, y: 0, scale: 1 }, 0.2)
          .fromTo(el.querySelector(".hp-ans"), { opacity: 0, x: 24 }, { opacity: 1, x: 0 }, 0);
      }
      tl.current = t;
    }, ref);
    return () => ctx.revert();
  }, [kind]);
  useEffect(() => { if (open) tl.current?.play(); else tl.current?.reverse(); }, [open]);
  return { ref, open, toggle: () => setOpen((o) => !o) };
};

/* Client slider: the chosen circle grows, the others step back */
export const useActiveClient = (list: RefObject<HTMLElement>, active: number) => {
  const first = useRef(true);
  useLayoutEffect(() => {
    if (!list.current) return;
    const duration = first.current || calm() ? 0 : 0.6;
    first.current = false;
    Array.from(list.current.querySelectorAll("button")).forEach((b, i) =>
      gsap.to(b, { scale: i === active ? 1.15 : 0.75, opacity: i === active ? 1 : 0.4, duration, ease: "power3.out" }));
  }, [list, active]);
};
