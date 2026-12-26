"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import I18N from "../i18n";
import BRAND from "../brand";
import { LogoFull } from "../components/Logo";
import Statement from "../sections/Statement";
import World from "../sections/World";
import MethodScene from "../components/MethodScene";
import Testimonials from "./Testimonials";

// Nexusdemy: night-palette sections (the look of the world panorama)
// alternating with white ones for rhythm.
const t = { ...I18N.en, lang: "en" };
const pad = (n) => String(n).padStart(2, "0");
// WhatsApp links open with the message already written, so booking is one tap.
export const wa = (msg) => `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`;
const BOOK = { href: wa(I18N.en.cta.waBook), target: "_blank", rel: "noopener noreferrer" };

// Reveals [data-reveal] (this page) and .reveal (shared sections) on first sight.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".vb [data-reveal], .vb .reveal");
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in", "in");
      io.unobserve(e.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Head({ title, sub, center, page }) {
  const H = page ? "h1" : "h2";
  return (
    <header className={`vb-head${center ? " center" : ""}`} data-reveal>
      <H className="vb-h2">{title}</H>
      {sub && <p className="vb-lead">{sub}</p>}
    </header>
  );
}

function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false); // phone menu
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const path = usePathname();
  // Inner pages start solid: the resources page is white, so a see-through nav would vanish.
  const home = path === "/";
  const links = [["/#courses", t.nav.courses], ["/method", t.nav.method], ["/#teachers", t.nav.teachers], ["/program", t.nav.pricing], ["/faq", t.nav.faq], ["/resources", t.nav.blog]];
  return (
    <nav className={`vb-nav${solid || open || !home ? " solid" : ""}`}>
      <a href="/" aria-label={BRAND.name}><LogoFull size={34} mono /></a>
      <div className="vb-links">{links.map(([href, l]) => <a key={href} href={href} className={(href === path || (href !== "/" && path?.startsWith(`${href}/`))) ? "is-current" : undefined}>{l}</a>)}</div>
      <a href="/students" className={`vb-student-link${path === "/students" ? " is-current" : ""}`}>{t.nav.students}</a>
      <a {...BOOK} className="vb-btn gold small">{t.nav.cta} <i>→</i></a>
      <button className="vb-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="vb-menu" onClick={() => setOpen(!open)}><i /><i /></button>
      <div id="vb-menu" className="vb-menu" hidden={!open}>
        {links.map(([href, l]) => <a key={href} href={href} className={href === path ? "is-current" : undefined} onClick={() => setOpen(false)}>{l}</a>)}
        <a href="/students" className={path === "/students" ? "is-current" : undefined} onClick={() => setOpen(false)}>{t.nav.students}</a>
      </div>
    </nav>
  );
}

function Hero() {
  const h = t.hero;
  return (
    <section id="top" className="vb-hero vb-night">
      <div className="vb-stars" aria-hidden="true" />
      <div className="vb-container vb-hero-grid">
        <div>
          <span className="vb-chip vb-rise"><b />{h.eyebrow}</span>
          <h1 className="vb-h1">
            <span className="vb-line"><span style={{ "--d": ".05s" }}>{h.title1}</span></span>
            <span className="vb-line"><span style={{ "--d": ".18s" }}><em>{h.title2}</em></span></span>
            <span className="vb-line"><span style={{ "--d": ".3s" }}>{h.title3}</span></span>
          </h1>
          <p className="vb-hero-sub vb-rise" style={{ "--d": ".5s" }}>{h.sub}</p>
          <div className="vb-actions vb-rise" style={{ "--d": ".65s" }}>
            <a {...BOOK} className="vb-btn gold">{h.cta} <i>→</i></a>
            <a href="#test" className="vb-btn ghost-light">{h.cta2}</a>
          </div>
        </div>

        <div className="vb-session vb-rise" style={{ "--d": ".4s" }} aria-hidden="true">
          <div className="vb-session-top"><span className="live"><b />Live</span><span>24:18</span></div>
          <div className="vb-msg coach"><span className="who">{h.coach}</span><p>{h.bubble1}</p></div>
          <div className="vb-msg you"><span className="who">{h.you}</span><p>{h.bubble2}</p></div>
          <div className="vb-msg coach typing"><p><i /><i /><i /> {h.typing}</p></div>
          <div className="vb-session-tags">{[h.tag1, h.tag2, h.tag3].map((x) => <span key={x}>✓ {x}</span>)}</div>
        </div>
      </div>

      <div className="vb-container vb-stats vb-rise" style={{ "--d": ".8s" }}>
        {[[h.stat1n, h.stat1l], [h.stat2n, h.stat2l], [h.stat3n, h.stat3l]].map(([n, l]) => (
          <div key={n}><strong>{n}</strong><span>{l}</span></div>
        ))}
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...t.marquee, ...t.marquee];
  return (
    <div className="vb-marquee" aria-hidden="true">
      <div className="vb-marquee-track">{items.map((m, i) => <span key={i}>{m.toLowerCase()}<b>✦</b></span>)}</div>
    </div>
  );
}

// Line icons for the four steps of the method (Learn, Practice, Feedback, Apply).
const STEP_ICONS = [
  // Learn: open book
  <><path d="M4 7.5C7.5 6 10.5 6.3 14 8.5v15c-3.5-2.2-6.5-2.5-10-1z" /><path d="M24 7.5C20.5 6 17.5 6.3 14 8.5v15c3.5-2.2 6.5-2.5 10-1z" /></>,
  // Practice: two speech bubbles
  <><path d="M4 6.5h12a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-6l-4 3.5v-3.5H4a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" /><path d="M20.5 11H24a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3.5L19 21h-4.5a2 2 0 0 1-2-2v-.5" /></>,
  // Feedback: check in a circle
  <><circle cx="14" cy="14" r="10.5" /><path d="M9 14.5l3.4 3.4L19.5 10.5" /></>,
  // Apply: arrow taking off
  <><path d="M5 22.5L22.5 5" /><path d="M11.5 5h11v11" /><path d="M5 15.5v7h7" /></>,
];

// A booking button repeated at the end of the key sections, so there is always one close by.
function BookCta() {
  return (
    <div className="vb-book" data-reveal>
      <a {...BOOK} className="vb-btn gold">{t.book.btn} <i>→</i></a>
      <span>{t.book.note}</span>
    </div>
  );
}

// Mobile: a booking bar pinned to the bottom of the screen once the hero is behind you.
// It hides while the offer, the testimonials form or the final call to action is on screen (they have their own button).
function StickyBook() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      const inView = (id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return r && r.top < vh && r.bottom > 0;
      };
      setShow(window.scrollY > vh * 0.8 && !inView("pricing") && !inView("packages") && !inView("testimonials") && !inView("cta"));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return (
    <div className={`vb-sticky${show ? " on" : ""}`} aria-hidden={!show}>
      <span>{t.book.barText}</span>
      <a {...BOOK} className="vb-btn gold small" tabIndex={show ? 0 : -1}>{t.book.barBtn} <i>→</i></a>
    </div>
  );
}

function Method() {
  const [active, setActive] = useState(-1);
  return (
    <>
      <section id="method" className="vb-section vb-night vb-page vb-method-hero">
        <div className="vb-stars" aria-hidden="true" />
        <div className="vb-container vb-method-grid">
          <div data-reveal>
            <span className="vb-chip"><b />{t.method.eyebrow}</span>
            <h1 className="vb-h2">{t.method.title}</h1>
            <p className="vb-lead">{t.method.sub}</p>
            <ol className="vb-method-legend">
              {t.method.steps.map((s, i) => (
                <li key={s.n} className={active === i ? "on" : ""} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(-1)}>
                  <i style={{ "--c": ["var(--lime)", "var(--orange)", "var(--navy-100)", "#fff"][i] }} />{s.t}
                </li>
              ))}
            </ol>
          </div>
          <MethodScene active={active} />
        </div>
      </section>
      <section className="vb-section vb-ink vb-method-steps">
        <div className="vb-container">
          <ol className="vb-steps cards">
            {t.method.steps.map((s, i) => (
              <li key={s.n} data-reveal style={{ "--d": `${i * 0.1}s` }} className={active === i ? "on" : ""}
                onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(-1)} onFocus={() => setActive(i)} tabIndex={0}>
                <span className="vb-step-icon" aria-hidden="true">
                  <svg viewBox="0 0 28 28" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{STEP_ICONS[i]}</svg>
                </span>
                <span className="vb-step-n">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <BookCta />
        </div>
      </section>
    </>
  );
}

// Home: only the outcome of each level (the quote). What you do in each one is on /program.
function Levels() {
  return (
    <section id="courses" className="vb-section vb-light">
      <div className="vb-container">
        <Head title={<>{t.courses.title} <em>{t.courses.title2}</em></>} />
        <dl className="vb-facts" data-reveal>
          {t.courses.facts.map((f) => <div key={f.n}><dt>{f.n}</dt><dd>{f.l}</dd></div>)}
        </dl>
        <div className="vb-levels">
          {t.courses.list.map((l, i) => {
            const quote = l.desc.split("“")[1];
            return (
              <article key={l.code} className="vb-level" data-reveal style={{ "--d": `${i * 0.12}s`, "--c": `var(--${l.color})`, "--ct": l.color === "lime" ? "var(--lime-700)" : `var(--${l.color})` }}>
                <div className="vb-level-top">
                  <span className="vb-level-tag"><b />{l.weeks}</span>
                  <span className="vb-level-num">{l.code}</span>
                </div>
                <h3>{l.name}</h3>
                <blockquote>“{quote}</blockquote>
                <a {...BOOK} className="vb-level-cta">{t.courses.cta} <i>→</i></a>
              </article>
            );
          })}
        </div>
        <a className="vb-levels-more" href="/program#levels">{t.courses.more} <i>→</i></a>
      </div>
    </section>
  );
}

function Academy() {
  const [open, setOpen] = useState(0);
  return (
    <section id="teachers" className="vb-section vb-ink">
      <div className="vb-container">
        <Head title={t.teachers.title} sub={t.teachers.sub} />
        <ul className="vb-pillars">
          {t.teachers.list.map((p, i) => (
            <li key={p.name} className={open === i ? "open" : ""} data-reveal style={{ "--d": `${i * 0.06}s` }}>
              <button onClick={() => setOpen(i)} onMouseEnter={() => setOpen(i)} aria-expanded={open === i}>
                <span className="vb-num">{pad(i + 1)}</span>
                <span className="name">{p.name}</span>
                <span className="plus" aria-hidden="true" />
              </button>
              <div className="body"><p>{p.desc}</p></div>
            </li>
          ))}
        </ul>
        <BookCta />
      </div>
    </section>
  );
}

function LevelTest() {
  const [state, setState] = useState("idle");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [picked, setPicked] = useState(null);
  const qs = t.test.questions;
  const start = () => { setState("playing"); setStep(0); setAnswers([]); setPicked(null); };
  const next = () => {
    if (picked == null) return;
    setAnswers([...answers, picked]);
    setPicked(null);
    if (step + 1 < qs.length) setStep(step + 1); else setState("done");
  };
  const scored = qs.filter((x) => x.correct != null);
  const score = qs.filter((x, i) => x.correct != null && answers[i] === x.correct).length;
  const replies = qs.flatMap((x, i) => x.replies?.[answers[i]] ?? []);
  const result = t.test.levels.find((l) => score >= l.min);

  return (
    <section id="test" className="vb-section vb-light">
      <div className="vb-container vb-split">
        <Head title={t.test.title} sub={t.test.sub} />
        <div className="vb-quiz" data-reveal>
          {state === "idle" && (
            <div className="vb-quiz-idle">
              <span className="vb-quiz-mark">?</span>
              <p>{t.test.facts}</p>
              <button className="vb-btn gold" onClick={start}>{t.test.start} <i>→</i></button>
            </div>
          )}
          {state === "playing" && (
            <div>
              <div className="vb-quiz-progress"><span>{t.test.progress} {step + 1} / {qs.length}</span><i style={{ "--w": `${(step / qs.length) * 100}%` }} /></div>
              <h3>{qs[step].q}</h3>
              {qs[step].hint && <p className="hint">{qs[step].hint}</p>}
              <div className="vb-options">
                {qs[step].options.map((o, i) => (
                  <button key={i} aria-pressed={picked === i} onClick={() => setPicked(i)}><span>{String.fromCharCode(65 + i)}</span>{o}</button>
                ))}
                {qs[step].correct != null && <button className="unsure" aria-pressed={picked === -1} onClick={() => setPicked(-1)}>{t.test.notSure}</button>}
              </div>
              <button className="vb-btn gold wide" disabled={picked == null} onClick={next}>{t.test.next} <i>→</i></button>
            </div>
          )}
          {state === "done" && (
            <div className="vb-quiz-done">
              <p className="vb-label">{t.test.result}</p>
              <h3>{result.name}</h3>
              {replies.map((x) => <p key={x} className="reply">{x}</p>)}
              <p>{result.msg}</p>
              <div className="vb-actions center">
                {result.ready
                  ? <a className="vb-btn gold" {...BOOK}>{t.test.book}</a>
                  : <>
                      <a className="vb-btn gold" href="/resources">{t.test.lessons}</a>
                      <a className="vb-btn ghost-light" href={wa(t.test.waHelp)} target="_blank" rel="noopener noreferrer">{t.test.write}</a>
                    </>}
                <button className="vb-btn ghost-light" onClick={start}>{t.test.retry}</button>
              </div>
              <details>
                <summary>{t.test.answers} · {score} / {scored.length} {t.test.correct}</summary>
                <ol>{scored.map((x) => <li key={x.q}>{x.q}<b>{x.options[x.correct]}</b></li>)}</ol>
              </details>
              <small>{t.test.note}</small>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Home: just the three packages. Everything else lives on /program.
function Programs() {
  const p = t.pricing;
  return (
    <section id="pricing" className="vb-section vb-night">
      <div className="vb-stars" aria-hidden="true" />
      <div className="vb-container">
        <Head title={p.title} sub={p.sub} center />
        <ul className="vb-simple" data-reveal>
          {p.packages.map((pk) => (
            <li key={pk.name} className={pk.highlight ? "feature" : undefined}>
              <h3>{pk.name}</h3>
              <p className="price">US${pk.price}</p>
              <p>{pk.short}</p>
            </li>
          ))}
        </ul>
        <p className="vb-simple-note">{p.level}</p>
        <div className="vb-actions center">
          <a {...BOOK} className="vb-btn gold">{p.cta} <i>→</i></a>
          <a href="/program" className="vb-btn ghost-light">{p.more}</a>
        </div>
      </div>
    </section>
  );
}

function LevelPrices({ prices }) {
  return (
    <dl className="vb-level-prices">
      {prices.map((n, i) => (
        <div key={i}><dt>{t.program.levelNames[i]}</dt><dd>US${n}</dd></div>
      ))}
    </dl>
  );
}

function Program() {
  const g = t.program;
  const p = t.pricing;
  return (
    <>
      <section className="vb-section vb-night vb-page">
        <div className="vb-stars" aria-hidden="true" />
        <div className="vb-container">
          <span className="vb-chip"><b />{g.eyebrow}</span>
          <Head title={g.title} sub={g.sub} page />
          <dl className="vb-facts on-night" data-reveal>
            {t.courses.facts.map((f) => <div key={f.n}><dt>{f.n}</dt><dd>{f.l}</dd></div>)}
          </dl>
        </div>
      </section>
      <section id="levels" className="vb-section vb-light">
        <div className="vb-container">
          <Head title={g.pathTitle} />
          <ol className="vb-path" data-reveal>
            {t.courses.list.map((l) => (
              <li key={l.code} style={{ "--c": `var(--${l.color})`, "--w": l.span }}>
                <span>{l.weeks}</span>
                <h3>{l.name}</h3>
                <p>{l.desc.split("“")[0].trim()}</p>
              </li>
            ))}
          </ol>
          <div className="vb-included" data-reveal>
            <h3>{g.includesTitle}</h3>
            <ul className="vb-checks">{g.includes.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>
      <section id="packages" className="vb-section vb-night">
        <div className="vb-stars" aria-hidden="true" />
        <div className="vb-container">
          <Head title={g.packagesTitle} sub={g.packagesSub} center />
          <div className="vb-plans vb-packages">
            {p.packages.map((pk, i) => (
              <article key={pk.name} className={`vb-plan${pk.highlight ? " feature" : ""}`} data-reveal style={{ "--d": `${i * 0.1}s` }}>
                {pk.highlight && <span className="vb-popular">{p.popular}</span>}
                <h3>{pk.name}</h3>
                <LevelPrices prices={pk.prices} />
                <ul className="vb-feats">
                  {pk.features.map((f) => <li key={f}>{f}</li>)}
                  {(pk.without || []).map((f) => <li key={f} className="no">{f}</li>)}
                </ul>
                <a href={wa(`Hi! I'd like to start the Foundation level with the ${pk.name} package (US$${pk.price}). Can I book my free class first?`)} target="_blank" rel="noopener noreferrer"
                  className={`vb-btn ${pk.highlight ? "ink" : "ghost-light"} wide`}>{p.packageCta} <i>→</i></a>
              </article>
            ))}
          </div>
          <div className="vb-level3" data-reveal>
            <h3 className="title">{g.level3.title}</h3>
            <ul className="vb-simple">
              {g.level3.list.map((x) => <li key={x.name} className={x.name === "Plus" ? "feature" : undefined}><h3>{x.name}</h3><p>{x.text}</p></li>)}
            </ul>
            <p className="vb-simple-note">{g.level3.note}</p>
          </div>
          <p className="vb-note" data-reveal>{p.guarantee}</p>
        </div>
      </section>
    </>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="vb-section vb-ink vb-faq vb-page">
      <div className="vb-stars" aria-hidden="true" />
      <div className="vb-container">
        <span className="vb-chip"><b />{t.faq.eyebrow}</span>
        <Head title={t.faq.title} page />
        <ul className="vb-pillars">
          {t.faq.list.map((f, i) => (
            <li key={f.q} className={open === i ? "open" : ""} data-reveal style={{ "--d": `${i * 0.06}s` }}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span className="vb-num">{pad(i + 1)}</span>
                <span className="name">{f.q}</span>
                <span className="plus" aria-hidden="true" />
              </button>
              <div className="body"><p>{f.a}</p></div>
            </li>
          ))}
        </ul>
        <BookCta />
      </div>
    </section>
  );
}

function Posts({ posts }) {
  return (
    <ul className="vb-posts">
      {posts.map((p, i) => (
        <li key={p.slug} data-reveal style={{ "--d": `${Math.min(i, 5) * 0.06}s`, "--c": `var(--${!p.color || p.color === "ink" ? "navy" : p.color})` }}>
          <a href={`/resources/${p.slug}`}>
            <span className="tag">{p.tag}</span>
            <span className="title">{p.title}</span>
            <span className="read">{p.read}</span>
            <span className="arrow">→</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Resources({ posts }) {
  return (
    <section id="blog" className="vb-section vb-light vb-page">
      <div className="vb-container">
        <span className="vb-chip light"><b />{t.blog.eyebrow}</span>
        <Head title={t.blog.title} sub={t.blog.sub} page />
        <Posts posts={posts} />
        <BookCta />
      </div>
    </section>
  );
}

function Lesson({ lesson, next, children }) {
  const b = t.blog;
  return (
    <>
      <section className="vb-section vb-night vb-page vb-lesson-head">
        <div className="vb-stars" aria-hidden="true" />
        <div className="vb-container">
          <a className="vb-back" href="/resources">← {b.back}</a>
          <h1 className="vb-h2">{lesson.title}</h1>
          <p>{lesson.tag} · {lesson.read}</p>
        </div>
      </section>
      <article className="vb-section vb-light vb-lesson-wrap">
        <div className="vb-lesson">
          {children}
          <aside className="vb-lesson-cta">
            <h2>{b.practiceNote}</h2>
            <p>{b.practiceSub}</p>
            <a {...BOOK} className="vb-btn gold">{t.book.btn} <i>→</i></a>
          </aside>
        </div>
      </article>
      <section className="vb-section vb-light vb-lesson-next">
        <div className="vb-container">
          <h2>{b.nextTitle}</h2>
          <Posts posts={next} />
        </div>
      </section>
    </>
  );
}

function Founder() {
  const f = t.founder;
  return (
    <section id="founder" className="vb-section vb-light vb-founder-wrap">
      <div className="vb-container vb-founder">
        {/* Left blank until the founder's photo is ready */}
        <div className="vb-portrait" data-reveal><span className="vb-portrait-name">{f.name}<small>{f.card}</small></span></div>
        <div data-reveal style={{ "--d": ".1s" }}>
          <h2 className="vb-h2">{f.title}</h2>
          <p className="vb-quote">“{f.bio2}”</p>
          <p className="vb-body">{f.bio1}</p>
          <p className="vb-sign">{f.name}<span>{f.role}</span></p>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="vb-cta vb-night">
      <div className="vb-stars" aria-hidden="true" />
      <div className="vb-container vb-cta-inner" data-reveal>
        <span className="vb-chip"><b />{BRAND.name}</span>
        <h2 className="vb-h1 small">{t.cta.title}</h2>
        <p>{t.cta.sub}</p>
        <div className="vb-actions center">
          <a className="vb-btn gold" {...BOOK}>{t.cta.btn} <i>→</i></a>
          <a className="vb-btn ghost-light" href={wa(t.cta.waAsk)} target="_blank" rel="noopener noreferrer"><b className="wa">●</b> {t.cta.btn2}</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const f = t.footer;
  return (
    <footer className="vb-footer">
      <div className="vb-container">
        <div className="vb-footer-top">
          <div>
            <LogoFull size={44} mono tagline />
            <p className="vb-footer-tag">{f.tag}</p>
          </div>
          <div className="vb-footer-cols">
            <div><h4>{f.navTitle}</h4><a href="/#courses">{t.nav.courses}</a><a href="/method">{t.nav.method}</a><a href="/#teachers">{t.nav.teachers}</a><a href="/#test">{t.nav.test}</a><a href="/faq">{t.nav.faq}</a></div>
            <div><h4>{f.companyTitle}</h4><a href="/#founder">{f.about}</a><a href="/#testimonials">{f.testimonials}</a><a href="/program">{f.careers}</a><a href={wa(t.cta.waAsk)} target="_blank" rel="noopener noreferrer">{f.contact}</a><a href="/resources">{f.press}</a></div>
            <div><h4>{f.legalTitle}</h4><a href="/legal/terms">{f.terms}</a><a href="/legal/privacy">{f.privacy}</a><a href="/legal/cookies">{f.cookies}</a></div>
          </div>
        </div>
        <p className="vb-footer-note">{f.notOfficial} <span lang="es">{f.notOfficialEs}</span></p>
        <div className="vb-footer-bottom"><span>{f.copy}</span><span>{f.lang}</span></div>
      </div>
    </footer>
  );
}

// Shared frame for every page: nav, page content, final call to action, footer, mobile bar.
// Lessons skip the final call to action, because they end with their own.
// The student area also skips the mobile bar, which offers the free class.
export function Page({ children, final = true, book = true }) {
  useReveal();
  return (
    <main className="vb">
      <Nav />
      {children}
      {final && <FinalCTA />}
      <Footer />
      {book && <StickyBook />}
    </main>
  );
}

export function ProgramPage() {
  return <Page><Program /></Page>;
}

export function MethodPage() {
  return <Page><Method /></Page>;
}

export function FaqPage() {
  return <Page><Faq /></Page>;
}

export function ResourcesPage({ posts }) {
  return <Page><Resources posts={posts} /></Page>;
}

// Terms, Privacy and Cookies: the text comes from src/legal.js, English first and then Spanish.
export function LegalPage({ title, updated, children }) {
  return (
    <Page final={false}>
      <section className="vb-section vb-night vb-page vb-lesson-head">
        <div className="vb-container">
          <h1 className="vb-h2">{title}</h1>
          <p>Last updated: {updated} · <a href="#es" lang="es">Leer en español</a></p>
        </div>
      </section>
      <article className="vb-section vb-light vb-legal"><div className="vb-lesson">{children}</div></article>
    </Page>
  );
}

export function LessonPage(props) {
  return <Page final={false}><Lesson {...props} /></Page>;
}

export default function Site() {
  useReveal();
  return (
    <main className="vb">
      <Nav />
      <Hero />
      <Marquee />
      <Statement t={t} />
      <World t={t} />
      <Academy />
      <Levels />
      <LevelTest />
      <Programs />
      <Founder />
      <Testimonials t={t.testimonials} />
      <FinalCTA />
      <Footer />
      <StickyBook />
    </main>
  );
}
