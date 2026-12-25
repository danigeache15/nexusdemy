"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import I18N from "../i18n";
import { SUPABASE_URL, SUPABASE_KEY } from "../supabase";
import { Page, wa } from "./Site";

// The student area. What each student can read is decided by the database rules in
// supabase/migrations, not here: this page only shows what the database returns.
const t = I18N.en.students;

let client;
const db = () => (client ??= createClient(SUPABASE_URL, SUPABASE_KEY));

function Help() {
  return <p className="vb-form-note">{t.help} <a href={wa(t.waHelp)} target="_blank" rel="noopener noreferrer">{t.helpLink}</a></p>;
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState("email"); // email, then code
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = (action) => async (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      setError((await action(data)) || "");
    } catch {
      setError(t.error);
    }
    setBusy(false);
  };

  const sendCode = run(async (data) => {
    const address = data.get("email").trim().toLowerCase();
    const { error: e } = await db().auth.signInWithOtp({ email: address, options: { shouldCreateUser: false } });
    // An unknown email gets the same answer as a known one, so nobody can use
    // this form to find out who is a student.
    if (e && e.code !== "otp_disabled") return e.status === 429 ? t.wait : t.error;
    setEmail(address);
    setStep("code");
  });

  const checkCode = run(async (data) => {
    const { error: e } = await db().auth.verifyOtp({ email, token: data.get("code").replace(/\s/g, ""), type: "email" });
    if (e) return e.status === 429 ? t.wait : t.badCode;
  });

  const testSignIn = run(async (data) => {
    const { error: e } = await db().auth.signInWithPassword({ email: data.get("email").trim(), password: data.get("password") });
    if (e) return e.message;
  });

  return (
    <div className="vb-students-in">
      {step === "email" ? (
        <form key="email" className="vb-form" onSubmit={sendCode}>
          <h2>{t.signIn}</h2>
          <label>{t.email}<input name="email" type="email" required autoComplete="email" defaultValue={email} /></label>
          {error && <p className="vb-form-error" role="alert">{error}</p>}
          <button className="vb-btn ink" disabled={busy}>{busy ? t.sending : t.send} <i>→</i></button>
          <Help />
        </form>
      ) : (
        <form key="code" className="vb-form" onSubmit={checkCode}>
          <h2>{t.codeTitle}</h2>
          <p className="vb-students-sent" role="status">{t.sent.replace("{email}", email)}</p>
          <label>{t.code}<input name="code" required autoFocus inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,12}" title={t.codeHint} /></label>
          {error && <p className="vb-form-error" role="alert">{error}</p>}
          <button className="vb-btn ink" disabled={busy}>{busy ? t.checking : t.enter} <i>→</i></button>
          <button type="button" className="vb-link" onClick={() => { setStep("email"); setError(""); }}>{t.otherEmail}</button>
          <Help />
        </form>
      )}
      {process.env.TEST_LOGIN && step === "email" && (
        <form className="vb-form vb-students-test" onSubmit={testSignIn}>
          <h2>Test students</h2>
          <p>Only on the private preview. This box is not on the live site.</p>
          <label>Test email<input name="email" type="email" required autoComplete="off" /></label>
          <label>Test password<input name="password" type="password" required autoComplete="off" /></label>
          <button className="vb-btn ink" disabled={busy}>Sign in as a test student <i>→</i></button>
        </form>
      )}
    </div>
  );
}

function Material({ m }) {
  const [failed, setFailed] = useState(false);
  const openFile = async () => {
    setFailed(false);
    const tab = window.open("", "_blank"); // opened before waiting, or browsers block it
    const { data, error } = await db().storage.from("materials").createSignedUrl(m.file_path, 3600);
    if (error) { tab?.close(); setFailed(true); return; }
    (tab ?? window).location.href = data.signedUrl;
  };
  const inside = <><span className="title">{m.title}{m.note && <small>{m.note}</small>}</span><span className="read">{m.url ? t.link : t.file}</span><span className="arrow">→</span></>;
  return (
    <li>
      {m.url
        ? <a href={m.url} target="_blank" rel="noopener noreferrer">{inside}</a>
        : <button type="button" onClick={openFile}>{inside}</button>}
      {failed && <p className="vb-form-error" role="alert">{t.fileError}</p>}
    </li>
  );
}

function Materials({ email }) {
  const [data, setData] = useState(null); // { levels, materials } or "error"

  useEffect(() => {
    let current = true;
    Promise.all([
      db().from("student_access").select("level").eq("active", true).order("level"),
      db().from("materials").select("id,level,week,title,note,url,file_path").order("week").order("position").order("title"),
    ]).then(([access, list]) => {
      if (current) setData(access.error || list.error ? "error" : { levels: access.data.map((a) => a.level), materials: list.data });
    });
    return () => { current = false; };
  }, [email]);

  if (!data) return <p role="status">{t.loading}</p>;
  if (data === "error") return <p className="vb-form-error" role="alert">{t.loadError}</p>;
  if (!data.levels.length) return <div className="vb-form"><h2>{t.closedTitle}</h2><p>{t.closed}</p><Help /></div>;

  return data.levels.map((level) => {
    const list = data.materials.filter((m) => m.level === level);
    const weeks = [...new Set(list.map((m) => m.week))];
    return (
      <section key={level} className="vb-students-level">
        <h2>{t.level} {level}: {t.levels[level - 1]}</h2>
        {!weeks.length && <p>{t.empty}</p>}
        {weeks.map((week) => (
          <div key={week} className="vb-students-week">
            <h3>{t.week} {week}</h3>
            <ul>{list.filter((m) => m.week === week).map((m) => <Material key={m.id} m={m} />)}</ul>
          </div>
        ))}
      </section>
    );
  });
}

export default function Students() {
  const [email, setEmail] = useState(); // undefined while checking, null when signed out

  useEffect(() => {
    const { data } = db().auth.onAuthStateChange((_event, session) => setEmail(session?.user.email ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <Page final={false} book={false}>
      <section className="vb-section vb-night vb-page vb-lesson-head">
        <div className="vb-stars" aria-hidden="true" />
        <div className="vb-container">
          <h1 className="vb-h2">{t.title}</h1>
          {email
            ? <p>{email} · <button type="button" className="vb-link" onClick={() => db().auth.signOut({ scope: "local" })}>{t.signOut}</button></p>
            : <p>{t.sub}</p>}
        </div>
      </section>
      <section className="vb-section vb-light vb-students">
        <div className="vb-container">
          {email === undefined ? <p role="status">{t.loading}</p> : email ? <Materials key={email} email={email} /> : <SignIn />}
        </div>
      </section>
    </Page>
  );
}
