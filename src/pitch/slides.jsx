"use client";

import { useEffect, useRef, useState } from "react";
import { R, Count, PaintedMark, useOn } from "./parts";

// The 15 slides, in the pitch-rubric order. Rule from the talks: never more than 6 words on screen;
// everything else is in the speaker notes (press N while presenting).

const Wordmark = ({ size = 120, color = "#fff" }) => (
  <span className="pt-word" style={{ fontSize: size, color }}>
    <b>ne<i>x</i>us</b><span>demy</span>
  </span>
);

// 1 · Logo
function Logo() {
  return (
    <div className="pt-center">
      <PaintedMark width={430} />
      <R d={2.4} fx="up" className="pt-mt"><Wordmark size={132} /></R>
    </div>
  );
}

// 2 · The intro video (muted)
function Video() {
  const ref = useRef(null);
  const on = useOn(0);
  const [blocked, setBlocked] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || !on) return;
    v.muted = true;
    v.currentTime = 0;
    v.play().catch(() => setBlocked(true));
    return () => v.pause();
  }, [on]);
  return (
    <div className="pt-video">
      <video ref={ref} src="/pitch/nexusdemy-intro.mp4" muted playsInline preload="auto"
        onClick={(e) => { const v = e.currentTarget; if (v.paused) { v.play(); setBlocked(false); } else v.pause(); }} />
      {blocked && (
        <button className="pt-play" onClick={() => { ref.current.play(); setBlocked(false); }} aria-label="Play video">▶</button>
      )}
    </div>
  );
}

// 3 · The statistic: employers' demand for English (ETS, 2026) vs employees' confidence (Pearson, 2024)
function Chart() {
  const demand = useOn(0), confident = useOn(1);
  return (
    <div className="pt-split">
      <R fx="left" className="pt-h1 navy" as="h2">Latin America</R>
      <div className="pt-bars">
        <div className="pt-bar-row">
          <R d={0.5} className="pt-bar-label">Employers: English is critical</R>
          <div className="pt-bar-track">
            <div className="pt-bar inside" style={{ width: demand ? "90%" : 0, background: "var(--p-orange)", transitionDelay: "0.5s" }}>
              <span><Count to={90} suffix="%" d={0.5} /></span>
            </div>
          </div>
        </div>
        <div className="pt-bar-row">
          <R at={1} d={0.1} className="pt-bar-label">Employees confident in English at work</R>
          <div className="pt-bar-track">
            <div className="pt-bar" style={{ width: confident ? "25%" : 0, background: "var(--p-sky)", transitionDelay: "0.2s" }}>
              <span><Count at={1} to={25} suffix="%" d={0.2} /></span>
            </div>
          </div>
        </div>
      </div>
      <p className="pt-cite">
        Sources: ETS, <i>TOEIC Global English Skills Report</i> (2026), survey of 1,300+ HR decision-makers in 17 countries, incl. Mexico and Brazil ·
        Pearson, <i>How English Empowers Your Tomorrow</i> (2024), survey of 5,000 employees in Brazil, Italy, Japan, Saudi Arabia and the US.
      </p>
    </div>
  );
}

// 4 · The people behind that statistic
const DOTS = Array.from({ length: 220 }, (_, i) => i);
function People() {
  return (
    <div className="pt-center">
      <div className="pt-dots" aria-hidden="true">
        {DOTS.map((i) => <R key={i} fx="pop" d={0.2 + (i % 22) * 0.03 + Math.floor(i / 22) * 0.05} className="pt-dot" />)}
      </div>
      <R d={0.3} className="pt-mega orange"><Count to={60} prefix="~" suffix=" M" dur={2.2} d={0.3} /></R>
      <R d={1.6} className="pt-sub navy">young professionals, 18–30,<br />who don't feel confident in English at work</R>
      {/* Estimate: Latin America & Caribbean, people aged 18–30 (≈137 M) × share employed (≈80 M) × 75% not confident. */}
      <p className="pt-cite">
        Estimate for Latin America and the Caribbean: population aged 18–30 (UN, <i>World Population Prospects 2024</i>, ≈137 M) ×
        employment rate (ILO, <i>Labour Market Trends in Latin America and the Caribbean</i>, 2026, ≈80 M working) ×
        75% not confident using English at work (Pearson, 2024).
      </p>
    </div>
  );
}

// 5 · The pain: they understand, but freeze when they speak
// Heights the voice bars reach while "talking" (fixed, so it looks the same every time).
const WAVE = [60, 110, 150, 90, 170, 120, 70, 140, 180, 100, 60, 130, 160, 90, 120, 70, 150, 100, 60, 110];

function Pain() {
  const frozen = useOn(1);
  return (
    <div className="pt-center">
      <div className="pt-swap">
        <R until={1} className="pt-h1 white" as="h2">They understand English.</R>
        <R at={1} className="pt-h1 gold" as="h2">They freeze when they speak.</R>
      </div>
      <div className={`pt-bubble${frozen ? " frozen" : ""}`} aria-hidden="true">
        {WAVE.map((h, i) => <i key={i} style={{ "--i": i, "--h": `${h}px` }} />)}
        <span className="pt-frost" />
        <svg className="pt-flake" viewBox="-60 -60 120 120">
          {[0, 60, 120].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M0,-52 V52 M-14,-40 L0,-28 L14,-40 M-14,40 L0,28 L14,40" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

// 6 · Competition: a comparison table. [CLICK] Nexusdemy's column arrives. [CLICK] The last row, which
// only Nexusdemy has, lights up.
// Cells: "yes" ✓, "part" (partly), "no" ✗, "?" = not confirmed yet (shown as a dashed "?" until it is filled in).
// Values come from the founder's competitor comparison table, plus "Live speaking practice" (see its row).
const RIVALS = ["Cumorah Academy", "ICO", "Toastmasters"];
const FEATURES = [
  // [feature,                     Cumorah, ICO,  Toastmasters]
  ["Live speaking practice",        "yes",   "yes", "yes"], // Cumorah: confirmed by the founder · ICO: 12 live group mentoring sessions with group exercises and feedback (institutodecomunicacion.com/metodo-nexus) · Toastmasters: speaking clubs
  ["Online, from anywhere",         "no",    "yes", "yes"], // Cumorah: in person, near Prague
  ["Live teacher-led classes",      "yes",   "no", "no"],  // ICO and Toastmasters: no live instructor
  ["Integrated curriculum",         "yes",   "yes", "no"],
  // Only Nexusdemy: Cumorah teaches English but not personal branding; ICO teaches branding but not in English.
  ["Personal branding, in English", "no",    "no", "no"],
];
const ONLY = FEATURES.length - 1; // the row only Nexusdemy has
const MARK = { yes: "✓", part: "½", no: "✗", "?": "?" };
const Cell = ({ v }) => <span className={`pt-mk ${v === "?" ? "unk" : v}`}>{MARK[v]}</span>;

function Competition() {
  const only = useOn(2);
  return (
    <div className="pt-pad">
      <div className="pt-table" role="table">
        <span />
        {RIVALS.map((r, j) => <R key={r} d={0.1 + j * 0.1} className="pt-th">{r}</R>)}
        <R at={1} fx="pop" className="pt-th us">Nexusdemy</R>
        {FEATURES.map(([f, ...vals], i) => [
          <R key={f} d={0.3 + i * 0.12} fx="left" className={`pt-td feat${i === ONLY && only ? " only" : ""}`}>{f}</R>,
          ...vals.map((v, j) => <R key={f + j} d={0.4 + i * 0.12 + j * 0.05} fx="pop" className="pt-td"><Cell v={v} /></R>),
          <R key={f + "us"} at={1} d={0.15 + i * 0.1} fx="pop" className="pt-td us"><Cell v="yes" /></R>,
        ])}
        <R at={1} className="pt-us-col" aria-hidden="true" />
        <R at={2} className="pt-only-row" style={{ "--row": ONLY + 1 }} aria-hidden="true" />
      </div>
    </div>
  );
}

// 7 · Solution: one program, three levels
const LEVELS = [
  { n: "01", name: "Foundation", color: "var(--p-sky)" },
  { n: "02", name: "Professional", color: "var(--p-yellow)" },
  { n: "03", name: "Opportunity", color: "var(--p-orange)" },
];
function Levels() {
  return (
    <div className="pt-pad">
      <R className="pt-h2 navy" as="h2">One program.</R>
      <svg className="pt-links" viewBox="0 0 1600 900" aria-hidden="true">
        <R as="path" at={2} fx="draw" pathLength="1" d="M643,387 L757,433" />
        <R as="path" at={3} fx="draw" pathLength="1" d="M943,507 L1057,553" />
      </svg>
      {LEVELS.map((l, i) => (
        <R key={l.n} at={i + 1} fx="pop" className="pt-level" style={{ left: 420 + i * 300, top: 250 + i * 120 }}>
          <span className="pt-circle" style={{ background: l.color }}>{l.n}</span>
          <b>{l.name}</b>
        </R>
      ))}
    </div>
  );
}

// 8 · Traction: the first Google Ads test (video-views campaign, Nov 11–14, 2026, from the Ad group report)
// 4,895 impressions · 816 views (16.7% view rate) · US$10.02 spent · US$0.012 average cost per view · 0 conversions tracked.
function AdResults() {
  const ring = useOn(1);
  return (
    <div className="pt-pad">
      <R className="pt-h2 navy pt-ads-title" as="h2">$10 of ads. Four days.</R>
      <div className="pt-stats ads">
        {[
          { at: 0, node: <Count to={4.9} decimals={1} suffix="K" d={0.3} />, label: "reached", color: "blue" },
          { at: 1, node: <Count at={1} to={816} />, label: "watched", color: "orange" },
          { at: 2, node: <Count at={2} to={1.2} decimals={1} suffix="¢" />, label: "per view", color: "blue" },
        ].map((s, i) => (
          <R key={s.label} at={s.at} d={i === 0 ? 0.3 : 0} className="pt-stat">
            <span className="pt-num-wrap">
              {i === 1 && (
                <svg className="pt-ring" viewBox="0 0 220 220" aria-hidden="true">
                  <circle cx="110" cy="110" r="100" />
                  {/* 816 of 4,895 who saw the ad watched it: a 17% view rate */}
                  <circle cx="110" cy="110" r="100" className="fill" style={{ strokeDashoffset: ring ? 628 * (1 - 0.167) : 628 }} />
                </svg>
              )}
              <span className={`pt-num ${s.color}`}>{s.node}</span>
            </span>
            <span className="pt-label">{s.label}</span>
          </R>
        ))}
      </div>
      <p className="pt-cite">Source: Nexusdemy Google Ads ad group report, video-views campaign, November 11–14, 2026.</p>
    </div>
  );
}

// 9 · Traction: demand before launch
function Traction() {
  const ring = useOn(1);
  return (
    <div className="pt-stats four">
      {[
        { at: 0, node: <Count to={42} />, label: "interviews", color: "blue" },
        { at: 1, node: <Count at={1} to={73} suffix="%" />, label: "blocked", color: "orange" },
        { at: 2, node: <Count at={2} to={464} prefix="$" />, label: "first sale", color: "navy", sale: true },
        { at: 3, node: <Count at={3} to={31} />, label: "waitlist", color: "blue" },
      ].map((s, i) => (
        <R key={s.label} at={s.at} fx={s.sale ? "pop" : "up"} className={`pt-stat${s.sale ? " sale" : ""}`}>
          <span className="pt-num-wrap">
            {i === 1 && (
              <svg className="pt-ring" viewBox="0 0 220 220" aria-hidden="true">
                <circle cx="110" cy="110" r="100" />
                <circle cx="110" cy="110" r="100" className="fill" style={{ strokeDashoffset: ring ? 628 * 0.27 : 628 }} />
              </svg>
            )}
            <span className={`pt-num ${s.color}`}>{s.node}</span>
          </span>
          <span className="pt-label">{s.label}</span>
        </R>
      ))}
    </div>
  );
}

// 10 · Go-to-market: the funnel
// Simplified channel icons (drawn here, no icon library), 100 × 100 each.
const WHATSAPP = { name: "WhatsApp", svg: (
  <>
    <rect width="100" height="100" rx="24" fill="#25D366" />
    <path d="M50 20a29 29 0 0 0-25 43.6L21 79l15.8-4A29 29 0 1 0 50 20z" fill="none" stroke="#fff" strokeWidth="6" strokeLinejoin="round" />
    <path d="M39 34.5c1.6-1.8 3.6-1.6 4.6.4l2.6 5.6c.7 1.5.2 2.6-1 3.8l-1.6 1.6c2 4.2 5.4 7.6 9.6 9.6l1.6-1.6c1.2-1.2 2.3-1.7 3.8-1l5.6 2.6c2 1 2.2 3 .4 4.6-2.6 2.4-6.6 3.4-12.4.6-6.4-3.2-11.6-8.4-14.8-14.8-2.8-5.8-1.8-9.8.6-12.4z" fill="#fff" />
  </>
) };
const SOCIAL = [
  { name: "YouTube", svg: (
    <>
      <rect width="100" height="100" rx="24" fill="#FF0000" />
      <rect x="16" y="28" width="68" height="44" rx="13" fill="#fff" />
      <path d="M43 39.5v21l18-10.5z" fill="#FF0000" />
    </>
  ) },
  { name: "Instagram", svg: (
    <>
      <defs>
        <linearGradient id="ptIg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#FEDA75" /><stop offset=".3" stopColor="#FA7E1E" />
          <stop offset=".6" stopColor="#D62976" /><stop offset="1" stopColor="#4F5BD5" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="url(#ptIg)" />
      <rect x="22" y="22" width="56" height="56" rx="17" fill="none" stroke="#fff" strokeWidth="7" />
      <circle cx="50" cy="50" r="13" fill="none" stroke="#fff" strokeWidth="7" />
      <circle cx="66.5" cy="33.5" r="4.5" fill="#fff" />
    </>
  ) },
  { name: "Facebook", svg: (
    <>
      <rect width="100" height="100" rx="24" fill="#1877F2" />
      <path d="M55 86V56h10l1.6-12H55v-7.4c0-3.4 1-5.8 6-5.8h6.2V20.2c-1.1-.2-4.8-.5-9-.5-9 0-15.2 5.5-15.2 15.6V44H33v12h10v30z" fill="#fff" />
    </>
  ) },
  { name: "TikTok", svg: (
    <>
      <rect width="100" height="100" rx="24" fill="#010101" />
      {[["#25F4EE", -2.5], ["#FE2C55", 2.5], ["#fff", 0]].map(([c, o]) => (
        <path key={c} transform={`translate(${o} ${o})`} fill={c}
          d="M55 18h11c.8 8.4 6.4 14 15 14.8v11.4c-5.6 0-10.6-1.8-15-5V63a20 20 0 1 1-20-20c1 0 2 .1 3 .2v11.6a8.6 8.6 0 1 0 6 8.2z" />
      ))}
    </>
  ) },
  { name: "LinkedIn", svg: (
    <>
      <rect width="100" height="100" rx="24" fill="#0A66C2" />
      <rect x="22" y="41" width="12" height="38" fill="#fff" />
      <circle cx="28" cy="27" r="7.5" fill="#fff" />
      <path d="M43 41h11.5v5.4c1.8-3.4 6-6.2 11.6-6.2C77 40.2 79 47 79 56v23H67V58.6c0-4.8-.8-8.4-5.4-8.4-4.8 0-6.6 3.4-6.6 8.4V79H43z" fill="#fff" />
    </>
  ) },
];

// The free things that build trust (from the go-to-market plan), as simple line icons.
const TRUST = [
  { name: "Level test", svg: (
    <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="22" y="16" width="56" height="70" rx="9" />
      <path d="M33 38l6 6 10-11M33 62l6 6 10-11M58 41h9M58 65h9" />
    </g>
  ) },
  { name: "Webinars", svg: (
    <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round">
      <rect x="12" y="30" width="54" height="40" rx="9" />
      <path d="M66 44l22-12v36L66 56z" />
    </g>
  ) },
  { name: "Mini-courses", svg: (
    <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round">
      <circle cx="50" cy="50" r="36" />
      <path d="M43 35v30l23-15z" fill="currentColor" />
    </g>
  ) },
];

function Market() {
  return (
    <div className="pt-pad">
      <div className="pt-funnel">
        {[["Reach", "sky", 760], ["Trust", "yellow", 580], ["Enroll", "orange", 400]].map(([w, c, width], i) => (
          <R key={w} at={i} fx="rise" className={`pt-tier ${c}`} style={{ width }}>{w}</R>
        ))}
        <div className="pt-flow" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} style={{ "--i": i }} />)}</div>
      </div>
      {/* Beside each tier, following the funnel's slope: where it happens.
          Reach: the social channels and YouTube (our Google video ad). Trust: the landing page and
          the three free trust builders. Enroll: the WhatsApp follow-up. */}
      <div className="pt-beside" style={{ top: 130, left: 950 }}>
        {SOCIAL.map((s, i) => (
          <R key={s.name} d={0.3 + i * 0.1} fx="pop" className="pt-logo" title={s.name}>
            <svg viewBox="0 0 100 100" role="img" aria-label={s.name}>{s.svg}</svg>
          </R>
        ))}
      </div>
      <div className="pt-beside" style={{ top: 314, left: 836, gap: 14 }}>
        <R at={1} d={0.3} fx="pop" className="pt-landing">
          <img src="/brand/nexusdemy-mark.svg" alt="" />
          <Wordmark size={42} color="var(--p-navy)" />
        </R>
        {TRUST.map((t, i) => (
          <R key={t.name} at={1} d={0.5 + i * 0.12} fx="pop" className="pt-tool">
            <span className="pt-tool-icon"><svg viewBox="0 0 100 100" aria-hidden="true">{t.svg}</svg></span>
            <span className="pt-tool-name">{t.name}</span>
          </R>
        ))}
      </div>
      <div className="pt-beside" style={{ top: 498, left: 770 }}>
        <R at={2} d={0.3} fx="pop" className="pt-logo" title={WHATSAPP.name}>
          <svg viewBox="0 0 100 100" role="img" aria-label={WHATSAPP.name}>{WHATSAPP.svg}</svg>
        </R>
      </div>
    </div>
  );
}

// 11 · Financials: year 1, profitable from month 2
function Money() {
  const drawn = useOn(0), m2 = useOn(1);
  const curve = "M120,620 C260,606 380,572 520,520 S860,380 1240,170";
  return (
    <div className="pt-pad">
      <div className="pt-swap top">
        <R until={1} className="pt-h2 white" as="h2">€29,400 in year one.</R>
        <R at={1} className="pt-h2 gold" as="h2">Profit from month two.</R>
      </div>
      <svg className="pt-chart" viewBox="0 0 1360 700" aria-hidden="true">
        <defs>
          <linearGradient id="ptArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFB703" stopOpacity=".35" />
            <stop offset="1" stopColor="#FFB703" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="axis" d="M120,640 H1300" />
        <path className={`area${drawn ? " on" : ""}`} d={`${curve} V640 H120 Z`} fill="url(#ptArea)" />
        <path className={`line${drawn ? " on" : ""}`} d={curve} pathLength="1" />
        <circle className={`m2${m2 ? " on" : ""}`} cx="235" cy="610" r="16" />
      </svg>
      <R d={0.4} className="pt-tag" style={{ left: 260, top: 700 }}>€450</R>
      {/* Month two: 4 students × €150 = €600 a month, above month-two costs (€429), so it is already profitable */}
      <R at={1} d={0.3} fx="pop" className="pt-callout" style={{ left: 600, top: 800 }}>4 students = profit</R>
      <R d={2.2} className="pt-tag gold" style={{ left: 1300, top: 250 }}>€4,800</R>
    </div>
  );
}

// 11b · Five-year projection. Year 1 = Projected Financial Statements.xlsx. Years 2–5 (founder's choices):
// average students a month 40 → 55 → 70 → 85; price €150 a month +5% a year; instructors €30 per student
// a month (+3% a year); marketing 6% and payment/platform fees 3% of revenue; overhead €1,920 a year and one
// part-time employee €9,900 a year (both +3%); no management hires; 15% tax. Net = (revenue − costs) × 0.85.
const YEARS = [
  { y: "Y1", rev: 29400, cost: 12181, net: 14636 },
  { y: "Y2", rev: 75600, cost: 33379, net: 35888 },
  { y: "Y3", rev: 109148, cost: 42757, net: 56432 },
  { y: "Y4", rev: 145861, cost: 52778, net: 79120 },
  { y: "Y5", rev: 185972, cost: 63478, net: 104120 },
];
const k = (n) => `€${Math.round(n / 1000)}K`;
function Projection() {
  const shown = useOn(0), costs = useOn(1);
  const H = 440, MAX = 190000;
  return (
    <div className="pt-pad">
      <R className="pt-h2 white" as="h2">Five years, one model.</R>
      <div className="pt-legend">
        <R d={0.2} as="span" className="rev">Revenue</R>
        <R at={1} as="span" className="cost">Costs</R>
      </div>
      <div className="pt-years">
        {YEARS.map((r, i) => (
          <div key={r.y} className="pt-year">
            <div className="pt-bars2" style={{ height: H }}>
              <div className={`pt-col rev${shown ? "" : " off"}`} style={{ height: `${(r.rev / MAX) * 100}%`, "--d": `${0.3 + i * 0.15}s` }}>
                <R d={0.9 + i * 0.15} as="span" className="pt-col-val">{k(r.rev)}</R>
              </div>
              <div className={`pt-col cost${costs ? "" : " off"}`} style={{ height: `${(r.cost / MAX) * 100}%`, "--d": `${i * 0.12}s` }} />
            </div>
            <span className="pt-year-label">{r.y}</span>
            <R at={1} d={0.6 + i * 0.12} fx="pop" as="span" className="pt-profit">+{k(r.net)}</R>
          </div>
        ))}
        <R at={1} d={0.5} className="pt-profit-label">Profit</R>
      </div>
      <p className="pt-cite light">
        Year 1 from our projected financial statements. Years 2–5: 40 → 55 → 70 → 85 students a month; €150 a month, +5% a year;
        instructors €30 per student a month; marketing 6% and payment fees 3% of revenue; one part-time employee; 15% tax; management hires not included.
      </p>
    </div>
  );
}

// 12 · Team
function Team() {
  return (
    <div className="pt-team">
      <div>
        <R className="pt-h2 navy" as="h2">Daniela Gómez Hernández</R>
        <R d={0.5} className="pt-sub orange">7 years teaching.</R>
        <R d={0.8} fx="pop" className="pt-cred">TOEFL certified</R>
        <R at={1} className="pt-hires-title">Next hires</R>
        <div className="pt-hires">
          {/* Instructors first: the first one joins in month 8 of year one (20 students; the €825/month payroll line
              in Projected Financial Statements.xlsx starts that month). */}
          {["Instructors", "Manager", "CFO", "CMO"].map((role, i) => (
            <R key={role} at={1} d={0.15 + i * 0.15} fx="pop" className="pt-hire-role">{role}</R>
          ))}
        </div>
      </div>
      <R fx="zoom" d={0.2} className="pt-founder"><PaintedMark width={300} d={0.6} /></R>
    </div>
  );
}

// 13 · The ask, as one sum: start-up + four quarters of running costs = year one
function Ask() {
  return (
    <div className="pt-pad pt-ask">
      <R className="pt-h2 white" as="h2">Our ask</R>
      <div className="pt-sum">
        <R d={0.3} className="pt-term"><span className="pt-val">€174</span><R until={1} as="span" className="pt-cap">Start</R></R>
        <R d={0.7} fx="pop" className="pt-op">+</R>
        {/* Each quarter: €700 marketing (ads on YouTube, Instagram, TikTok, Facebook, LinkedIn), €200 instructors
            and content (webinars, mini-courses), €100 tools and website. */}
        <R d={0.9} className="pt-term"><span className="pt-val">€1,000 × 4</span><R until={1} as="span" className="pt-cap">Quarterly</R></R>
        <R d={1.3} fx="pop" className="pt-op">=</R>
        <R d={1.5} fx="zoom" className="pt-term total">
          <span className="pt-val">€4,174</span>
          <R until={1} as="span" className="pt-cap">Year one</R>
        </R>
      </div>
      <R at={1} fx="pop" className="pt-source">From grants, not equity.</R>
    </div>
  );
}

// 14 · Close
function Close() {
  return (
    <div className="pt-center">
      <PaintedMark width={400} />
      <R d={2.4} className="pt-h1 white pt-mt" as="h2">Thank you.</R>
    </div>
  );
}

export const SLIDES = [
  { Slide: Logo, steps: 0, theme: "teal",
    notes: "(Stand still, look at the room.) This is Nexusdemy." },
  { Slide: Video, steps: 0, theme: "black",
    notes: "(Let the video play.) The world is bigger than your comfort zone. Nexusdemy is an online academy where B1+ English learners turn what they know into real opportunities." },
  { Slide: Chart, steps: 1, theme: "cream",
    notes: "90% of employers say English is critical to their success; in Mexico, 92% of HR leaders say a company without English is at a disadvantage… [CLICK] …but only 25% of employees feel confident using English at work in all four skills. That is the gap." },
  { Slide: People, steps: 0, theme: "cream",
    notes: "That gap is not a percentage. In Latin America, it is about 60 million young professionals, between 18 and 30, who work but don't feel confident using English at work." },
  { Slide: Pain, steps: 1, theme: "navy",
    notes: "They understand English: they read it, write it, pass the exams. [CLICK] But they freeze when they speak. In an interview, in a meeting, the knowledge is there and the words don't come out. One of them told us: \"I don't need more grammar. I need to stop freezing.\"" },
  { Slide: Competition, steps: 2, theme: "cream",
    notes: "Each option solves one piece. Cumorah Academy has teachers and a full curriculum, but it is in person, near Prague. ICO teaches communication and personal branding, online, but not in English and without a live teacher. Toastmasters gives you speaking practice, but no teacher and no curriculum. [CLICK] Nexusdemy brings it all together: live speaking practice, online from anywhere, with a teacher, in one integrated program. [CLICK] And one thing nobody else offers: we build your personal brand, in English, so you can show what you know in an interview, on LinkedIn, in a meeting." },
  { Slide: Levels, steps: 3, theme: "cream",
    notes: "One program, three levels. [CLICK] Foundation, month one: practical English and confidence. [CLICK] Professional, month two: communication, personal branding, leadership, networking. [CLICK] Opportunity, months three and four: interviews, presentations, your own action plan. Every class: learn, practise, get feedback, apply." },
  { Slide: AdResults, steps: 2, theme: "cream",
    notes: "Before spending real money, we tested whether our message lands. One video ad on Google, ten dollars, four days, November 11 to 14. It reached about 4,900 people. [CLICK] 816 of them chose to watch it: a 17% view rate. [CLICK] That cost just over one cent per view. This was an awareness test, so it didn't track sign-ups; the next campaign sends viewers to the free level test and the waitlist, so we can measure cost per student. (Ten dollars is about nine euros. If asked about prices: Foundation from US$89, Professional from US$125, Opportunity from US$250; the website offers each level in Essential, Plus and Premium packages, up to US$179 for Foundation.)" },
  { Slide: Traction, steps: 3, theme: "cream",
    notes: "We tested demand before launching. 42 customer interviews. [CLICK] 73% named speaking confidence as their main blocker. [CLICK] And we have made our first sale, 464 dollars, about 400 euros, the full four-month program: someone paid for Nexusdemy before we even launched. [CLICK] And 31 people joined our waitlist from organic outreach, before any ads. The website, prices and free level test are live." },
  { Slide: Market, steps: 2, theme: "cream",
    notes: "Reach: short videos and carousels on Instagram, TikTok and Facebook, posts on LinkedIn, and video ads on YouTube, for our two personas: Alejandro, a 22-year-old student who works part-time, and Camila, a 28-year-old developer. [CLICK] Trust: webinars, free mini-courses and a free English level test. [CLICK] Enroll: we follow up on WhatsApp and students enroll level by level. Marketing budget: 700 euros a quarter; in the first month we want to reach 200 people and 20 interested students." },
  { Slide: Money, steps: 1, theme: "navy",
    notes: "Year one: €29,400 in revenue, from €450 in month one to €4,800 in month twelve. Startup cost: €174. Prices start at 89 dollars a level; with the Plus and Premium packages, we plan on an average of about €150 a month per student. [CLICK] In month two, four students already cover our costs: €600 in, about €430 out. So we are profitable from month two: about €273 net in month two, over €2,600 by month twelve. And if we only kept month twelve's 32 students, year two would already bring €57,600; with the growth we plan, it is about €75,600, as the next slide shows." },
  { Slide: Projection, steps: 1, theme: "navy",
    notes: "Now five years. Year one comes straight from our financial statements: €29,400. From there we assume steady growth: about 40 students a month in year two, 55, 70, and 85 by year five, and a 5% price increase each year. That takes revenue to about €76,000 in year two and €186,000 in year five. [CLICK] Costs grow with students, mostly instructors at about €30 per student a month, plus marketing at 6% of revenue and payment fees. We don't add management salaries here, so this is the teaching business on its own; the Manager, CFO and CMO on the next slide join only once profit pays for them. Profit after tax: €15,000 in year one, €36,000 in year two, and about €104,000 in year five." },
  { Slide: Team, steps: 1, theme: "cream",
    notes: "Nexusdemy was founded by Daniela Gómez Hernández, an English teacher with seven years of experience and a TOEFL certificate; she leads vision, curriculum and the student experience. [CLICK] Our first hire is instructors. Around month eight of year one we reach about 20 students a month, more groups than one teacher can run while also running the company, so that is when the first part-time instructor joins; it is already in our budget. As we grow, we add specialist instructors in leadership and public speaking. Later, once profit can pay for them, come a Business Manager, a CFO and a CMO; they are not in the five-year numbers you just saw, so those numbers are the teaching business on its own." },
  { Slide: Ask, steps: 1, theme: "navy",
    notes: "Our ask: 174 euros to start the business, plus 1,000 euros a quarter to grow it. 700 euros of that is marketing: video ads on YouTube, Instagram, TikTok, Facebook and LinkedIn. Our first test cost about one cent per view, so even at a few times that cost, this reaches thousands of new people every quarter. The rest pays instructors and content, like webinars and mini-courses, and our tools and website. Four quarters: 4,174 euros for our first year, and it helps us reach 40 students a month in year two. [CLICK] We want to fund it with grants and business plan competitions, like Erasmus for Young Entrepreneurs and Premios EmprendeXXI, not by selling part of the company, and with partners such as universities to reach students. We are profitable from month two either way; this money is what lets us grow faster than profit alone would allow." },
  { Slide: Close, steps: 0, theme: "teal",
    notes: "Because the world is bigger than your comfort zone. Thank you." },
];
