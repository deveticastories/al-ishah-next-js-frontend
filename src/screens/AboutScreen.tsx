import ValuesSection from "@/components/about/ValuesSection";
import WhoWeAreSection from "@/components/about/WhoWeAreSection";
import WhyChooseSection from "@/components/about/WhyChooseSection";
import Button from "@/components/common/Button";
import CtaBanner from "@/components/common/CtaBanner";
import MarketsSection from "@/components/common/MarketsSection";
import PageHero from "@/components/common/PageHero";
import ContactFooter from "@/components/layout/ContactFooter";
import Header from "@/components/layout/Header";
import { COMPANY_NAME } from "@/utils/Constants";
import { Images } from "@/utils/Images";
import { Routes } from "@/utils/Routes";

export default function AboutScreen() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <PageHero
          image={Images.aboutHero}
          imageAlt="Warehouse workers beside a parcel conveyor"
          title={["Aligning Global Brands", "with Business Needs"]}
          description="Sourcing from Asia, the Middle East and Europe, we provide a diverse selection of registered brands and quality products to meet business requirements."
          actions={
            <>
              <Button href={Routes.products} className="w-[187px]">
                Browse Products
              </Button>
              <Button href={Routes.contact} variant="outline" className="w-[187px]">
                Enquire Now
              </Button>
            </>
          }
        />
        <WhoWeAreSection />
        <ValuesSection />
        <WhyChooseSection />
        <MarketsSection />
        <CtaBanner
          label="Let's Collaborate"
          title={["Exploring Products for", "Your Business Needs?"]}
          description={`Get in touch with ${COMPANY_NAME} to learn more about our products, brand partnerships and potential business partnerships.`}
          actions={
            <Button href="#contact" className="min-w-32 px-[18px]">
              Enquire Now
            </Button>
          }
        />
      </main>
      <ContactFooter currentHref={Routes.about} />
    </>
  );
}
