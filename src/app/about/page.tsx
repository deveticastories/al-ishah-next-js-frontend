import type { Metadata } from "next";
import AboutScreen from "@/screens/AboutScreen";

export const metadata: Metadata = {
  title: "About Al Ihsas | Connecting Global Brands Across Key Markets",
  description:
    "Discover how Al Ihsas connects global brands with businesses through trusted sourcing and partnerships, serving building material companies across core markets.",
};

export default function Page() {
  return <AboutScreen />;
}
