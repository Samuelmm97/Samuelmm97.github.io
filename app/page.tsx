import type { Metadata } from "next";
import { absolutePublicUrl } from "./lib/site";
import { Portfolio } from "./portfolio/Portfolio";

export const metadata: Metadata = {
  alternates: {
    canonical: absolutePublicUrl("/"),
  },
};

export default function Home() {
  return <Portfolio />;
}
