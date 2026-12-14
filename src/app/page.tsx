import type { Metadata } from "next";
import HomeScreen from "@/screens/HomeScreen";

export const metadata: Metadata = {
  title: "Al Ihsas General Trading | Quality Products in UAE",
  description:
    "Explore quality drainage and construction products from trusted brands. Al Ihsas connects businesses with reliable Building materials suppliers across the UAE.",
};

export default function Page() {
  return <HomeScreen />;
}
