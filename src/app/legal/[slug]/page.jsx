import { LegalPage } from "../../../site/Site";
import "../../../site/site.css";
import BRAND from "../../../brand";
import LEGAL from "../../../legal";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const { en } = LEGAL[(await params).slug];
  return { title: `${en.title} — ${BRAND.name}`, description: en.intro };
}

function Text({ doc }) {
  return (
    <>
      <p className="vb-lesson-intro">{doc.intro}</p>
      {doc.body.map((b, i) => (
        b.h ? <h2 key={i}>{b.h}</h2> : b.p ? <p key={i}>{b.p}</p> : <ul key={i}>{b.list.map((x) => <li key={x}>{x}</li>)}</ul>
      ))}
    </>
  );
}

export default async function Page({ params }) {
  const { en, es, updated } = LEGAL[(await params).slug];
  return (
    <LegalPage title={en.title} updated={updated.en}>
      <Text doc={en} />
      <section id="es" lang="es" className="vb-legal-es">
        <h2 className="vb-legal-title">{es.title}</h2>
        <p>Última actualización: {updated.es}</p>
        <Text doc={es} />
      </section>
    </LegalPage>
  );
}
