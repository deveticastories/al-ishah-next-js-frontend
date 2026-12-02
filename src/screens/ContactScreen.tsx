import Button from "@/components/common/Button";
import CtaBanner from "@/components/common/CtaBanner";
import PageHero from "@/components/common/PageHero";
import ContactDetailsSection from "@/components/contact/ContactDetailsSection";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { Images } from "@/utils/Images";
import { Routes } from "@/utils/Routes";

export default function ContactScreen() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          image={Images.contactHero}
          imageAlt="Drainage channel with black grating on a wet tiled floor"
          title={["Your Requirements Matter"]}
          description="Need Additional Information Or Questions About Our Products? We’re Here To Help. Contact our team for product enquiries, quotations and support."
          darken
        />
        <ContactDetailsSection />
        <CtaBanner
          className="pb-[94px] pt-20 lg:pt-[113px]"
          label="Get Assistance"
          title={["How May We Support Your Requirements?"]}
          description="Reach out to our team to get product details, a quotation and place your order according to your needs."
          actions={
            <Button href="#enquiry" className="w-[187px]">
              Connect With Us
            </Button>
          }
        />
      </main>
      <Footer currentHref={Routes.contact} className="bg-footer-bg" />
    </>
  );
}
