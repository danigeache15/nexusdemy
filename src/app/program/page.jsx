import { ProgramPage } from "../../site/Site";
import "../../site/site.css";
import BRAND from "../../brand";

export const metadata = {
  title: `Speak Up Program — ${BRAND.name}`,
  description: "Three levels in 4 months: live online English classes, 4 a week, 45 minutes each, with a maximum of 5 students. See what's included and choose your package.",
};

export default function Page() {
  return <ProgramPage />;
}
