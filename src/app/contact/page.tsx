import type { Metadata } from "next";
import ContactScreen from "@/screens/ContactScreen";

export const metadata: Metadata = {
  title: "Contact Al Ihsas | Trading Companies in Dubai – Get in Touch",
  description:
    "Connect with Al Ihsas General Trading for product enquiries, partnerships and reliable sourcing support.",
};

export default function Page() {
  return <ContactScreen />;
}
