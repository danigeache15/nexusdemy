"use client";

import { useEffect, useState } from "react";
import { SUPABASE_URL, SUPABASE_KEY } from "../supabase";

const ENDPOINT = `${SUPABASE_URL}/rest/v1/testimonials`;
const HEADERS = { apikey: SUPABASE_KEY, "Content-Type": "application/json" };

// Testimonials about Daniela as a teacher. Visitors write one here; it stays hidden
// until "approved" is set to true in Supabase (table "testimonials").
export default function Testimonials({ t }) {
  const [list, setList] = useState([]);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    fetch(`${ENDPOINT}?select=id,name,relation,message&order=created_at.desc&limit=30`, { headers: HEADERS })
      .then((r) => (r.ok ? r.json() : []))
      .then(setList)
      .catch(() => {}); // the form still shows if the list can't load
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) { setStatus("done"); return; } // only bots fill the hidden field
    const message = data.get("message").trim();
    if (message.length < 20) { setStatus("short"); form.elements.message.focus(); return; }
    setStatus("sending");
    try {
      const r = await fetch(ENDPOINT, {
        method: "POST",
        headers: { ...HEADERS, Prefer: "return=minimal" },
        body: JSON.stringify({
          name: data.get("name").trim(),
          relation: data.get("relation").trim() || null,
          message,
          consent: data.get("consent") === "on",
        }),
      });
      setStatus(r.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="testimonials" className="vb-section vb-light">
      <div className="vb-container">
        {list.length > 0 && (
          <>
            <header className="vb-head">
              <h2 className="vb-h2">{t.title}</h2>
              <p className="vb-lead">{t.sub}</p>
            </header>
            <ul className="vb-testi-list">
              {list.map((x) => (
                <li key={x.id}>
                  <blockquote>“{x.message}”</blockquote>
                  <p>{x.name}{x.relation && <span>{x.relation}</span>}</p>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="vb-testi">
          <header className="vb-head" data-reveal>
            {list.length === 0 && <h2 className="vb-h2">{t.title}</h2>}
            <p className="vb-lead">{t.invite}</p>
          </header>
          {status === "done" ? (
            <div className="vb-form vb-form-done" role="status">
              <h3>{t.thanksTitle}</h3>
              <p>{t.thanks}</p>
            </div>
          ) : (
            <form className="vb-form" onSubmit={submit}>
              <h3>{t.formTitle}</h3>
              <label>{t.name}<input name="name" required minLength={2} maxLength={80} autoComplete="name" /></label>
              <label>{t.relation}<input name="relation" maxLength={120} placeholder={t.relationHint} /></label>
              <label>{t.message}<textarea name="message" required minLength={20} maxLength={1200} placeholder={t.messageHint} /></label>
              <label className="vb-form-hp" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              <label className="vb-consent"><input type="checkbox" name="consent" required /><span>{t.consent} <a href="/legal/privacy" target="_blank" rel="noopener">{t.privacy}</a></span></label>
              {(status === "error" || status === "short") && <p className="vb-form-error" role="alert">{t[status]}</p>}
              <button className="vb-btn ink" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send} <i>→</i></button>
              <p className="vb-form-note">{t.note}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
