import Button from "@/components/common/Button";
import PageHero from "@/components/common/PageHero";
import { Images } from "@/utils/Images";
import { Routes } from "@/utils/Routes";

export default function HeroSection() {
  return (
    <PageHero
      image={Images.heroHarborCranes}
      imageAlt="Al Ihsas truck at a container port at sunset"
      slides={[
        {
          image: Images.heroPortSunset,
          alt: "Container truck between stacked shipping containers at sunset",
        },
        {
          image: Images.hero,
          alt: "Port cranes along the waterfront at sunset",
        },
        {
          image: Images.heroContainerShip,
          alt: "Aerial view of a cargo ship loaded with shipping containers",
        },
      ]}
      title={["Global Connections. Quality Trade.", "General Trading Companies in Dubai."]}
      description="Representing a wide selection of registered brands, the company sources and distributes quality products manufactured across Asia, the Middle East and Europe."
      actions={
        <>
          <Button href={Routes.products} className="w-[187px]">
            Explore Products
          </Button>
          <Button href={Routes.about} variant="outline" className="w-[187px]">
            About Company
          </Button>
        </>
      }
    />
  );
}
