import Students from "../../site/Students";
import "../../site/site.css";
import BRAND from "../../brand";

export const metadata = {
  title: `Student area — ${BRAND.name}`,
  description: "Your class materials, week by week.",
  robots: { index: false },
};

export default function Page() {
  return <Students />;
}
