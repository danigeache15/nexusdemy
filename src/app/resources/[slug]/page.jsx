import { LessonPage } from "../../../site/Site";
import "../../../site/site.css";
import BRAND from "../../../brand";
import LESSONS, { minutes } from "../../../lessons";

export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map(({ slug }) => ({ slug }));

const find = (slug) => LESSONS.find((l) => l.slug === slug);

export async function generateMetadata({ params }) {
  const l = find((await params).slug);
  return { title: `${l.title} — ${BRAND.name}`, description: l.summary, openGraph: { title: l.title, description: l.summary, type: "article" } };
}

function Block({ b }) {
  if (b.h) return <h2>{b.h}</h2>;
  if (b.p) return <p>{b.p}</p>;
  if (b.list) return <ul>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>;
  if (b.steps) return <ol>{b.steps.map((x) => <li key={x}>{x}</li>)}</ol>;
  if (b.phrases) return (
    <dl className="vb-phrases">{b.phrases.map(([a, c]) => <div key={a}><dt lang="en">{a}</dt><dd>{c}</dd></div>)}</dl>
  );
  if (b.swaps) return (
    <ul className="vb-swaps">
      {b.swaps.map(([a, c]) => (
        <li key={a}>
          <p><small>Instead of</small>{a}</p>
          <p className="good"><small>Try</small>{c}</p>
        </li>
      ))}
    </ul>
  );
  return <figure className="vb-example"><figcaption>{b.label}</figcaption><blockquote>{b.example}</blockquote></figure>;
}

export default async function Page({ params }) {
  const l = find((await params).slug);
  const i = LESSONS.indexOf(l);
  const next = [1, 2, 3].map((n) => LESSONS[(i + n) % LESSONS.length]).map(({ slug, tag, title }) => ({ slug, tag, title }));
  return (
    <LessonPage lesson={{ tag: l.tag, title: l.title, read: `${minutes(l)} min` }} next={next}>
      <p className="vb-lesson-intro">{l.intro}</p>
      {l.body.map((b, n) => <Block key={n} b={b} />)}
      <section className="vb-practice">
        <h2>Practise</h2>
        <p>Think of your answer first. Then open ours.</p>
        {l.practice.map((x) => (
          <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>
        ))}
      </section>
      <section className="vb-speak">
        <h2>Now say it out loud</h2>
        <p>{l.speak}</p>
      </section>
    </LessonPage>
  );
}
