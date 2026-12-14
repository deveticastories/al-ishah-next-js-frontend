import type { Metadata } from "next";
import AllProductsScreen from "@/screens/AllProductsScreen";

export const metadata: Metadata = {
  title: "Dubai General Trading LLC - Global Building Material Supply!",
  description:
    "Al Ihsas connects global brands with businesses through trusted sourcing, supplying quality products to Building material companies across key markets globally.",
};

export default function Page() {
  return <AllProductsScreen />;
}
