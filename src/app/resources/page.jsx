import { ResourcesPage } from "../../site/Site";
import "../../site/site.css";
import BRAND from "../../brand";
import LESSONS, { minutes } from "../../lessons";

export const metadata = {
  title: `Free resources — ${BRAND.name}`,
  description: "Free mini lessons on English and professional communication: job interviews, presentations, networking, meetings and your LinkedIn profile in English.",
};

export default function Page() {
  return <ResourcesPage posts={LESSONS.map((l) => ({ slug: l.slug, tag: l.tag, title: l.title, color: l.color, read: `${minutes(l)} min` }))} />;
}
