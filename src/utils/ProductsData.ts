import type { StaticImageData } from "next/image";
import { Images } from "./Images";

export type ProductSpec = { label: string; value: string };

// Full product sheet shown when a catalogue card is clicked (content from the Al Ihsas product catalogue PDF)
export type ProductDetails = {
  overview: string;
  images: { src: StaticImageData; alt: string }[];
  groups: { title: string; items: string[] }[];
};

export type CatalogueProduct = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  specs: ProductSpec[];
  details: ProductDetails;
};

export type HighlightIcon = "box" | "document" | "chat";

export type BrandCatalogue = {
  brandId: string;
  // Search engine description and keywords for the brand page
  seo?: { title?: string; description: string; keywords?: string[] };
  // Falls back to the shared products hero photo when a brand has no image of its own
  hero: {
    title: string[];
    description: string;
    image?: StaticImageData;
    imageAlt: string;
    // Set for light photos that need a dark tint behind the white hero copy
    darken?: boolean;
  };
  about: {
    title: string[];
    description: string;
    image?: StaticImageData;
    imageAlt?: string;
    // Wide product shots on white show whole instead of being cropped to the slot
    imageFit?: "cover" | "contain";
  };
  highlights: { title: string; description: string; icon: HighlightIcon }[];
  catalogue: {
    title: string;
    description: string;
    products: CatalogueProduct[];
  };
  cta: { title: string[]; description: string };
};

// Brands without an entry here don't have a catalogue page yet
export const BRAND_CATALOGUES: Record<string, BrandCatalogue> = {
  dakota: {
    brandId: "dakota",
    seo: {
      title: "Al Ihsas | Dakota Drainage Channel UAE Supply Solutions Ltd.",
      description:
        "Al Ihsas is among trusted drainage channel suppliers, offering reliable drainage products and solutions for construction and infrastructure projects in the UAE.",
      keywords: [
        "supplier for adjustable pedestals in uae",
        "supplier raised floor in uae",
        "supplier for grating channel in UAE",
      ],
    },
    hero: {
      title: ["Dakota Drainage Channel,", "Drainages & Pedestals"],
      description:
        "Visit Dakota to find drainage channels, catch pits, floor support systems and tile levelling solutions for modern construction and outdoor projects.",
      image: Images.dakotaHero,
      imageAlt: "Dakota drainage channel with galvanized steel grating",
      darken: true,
    },
    about: {
      title: ["Essential Products for Construction", "& Exterior Spaces"],
      description:
        "Dakota's product offerings featured in our catalogue encompass drainage systems and installation accessories in a variety of different designs, materials and sizes. Explore the products and their features from drainage channels on the outside to height-adjustable floor support to tile levelling products to determine which is right for your project. Dakota products are available in the UAE for adjustable pedestals, raised floor systems and grating channels, helping you to source the right product for your site.",
      image: Images.dakotaBrandAbout,
      imageAlt: "Modern home with landscaped outdoor space",
    },
    highlights: [
      {
        title: "Multiple Product Offerings",
        description: "Full range of drainage and installation solutions.",
        icon: "box",
      },
      {
        title: "Product Dimensions & Materials",
        description: "Discuss the various sizes, materials and technical specifications.",
        icon: "document",
      },
      {
        title: "Product Consultation",
        description: "Reach out to our staff for product information and support.",
        icon: "chat",
      },
    ],
    catalogue: {
      title: "Discover Dakota’s Product Range",
      description:
        "Check out the product range to see which products are available, their sizes, materials and technical specifications.",
      products: [
        {
          id: "arkimade-paving",
          title: "Arkimede For Paving",
          description: "Adjustable Floor Support Systems for Tiles.",
          image: Images.dakotaArkimadePaving,
          specs: [
            { label: "Application", value: "Raised paving" },
            { label: "Height range", value: "10 mm to 1000 mm with extension" },
          ],
          details: {
            overview:
              "Leveling pedestals for raised paving tiles to correct uneven surfaces. Six height options are available, with extensions allowing heights of up to 1000 mm.",
            images: [
              {
                src: Images.dakotaArkimadePavingInstalled,
                alt: "Arkimede pedestals supporting raised paving tiles",
              },
              {
                src: Images.dakotaArkimadePavingPedestals,
                alt: "Arkimede paving pedestals at different heights",
              },
            ],
            groups: [
              { title: "Application", items: ["Raised paving tiles"] },
              {
                title: "Adjustable heights",
                items: [
                  "10–20 mm",
                  "18–35 mm",
                  "35–60 mm",
                  "60–115 mm",
                  "115–220 mm",
                  "220–1000 mm (with extension)",
                ],
              },
            ],
          },
        },
        {
          id: "arkimade-decking",
          title: "Arkimede For Decking",
          description: "Adjustable Pedestal Systems for WPC Decking.",
          image: Images.dakotaArkimadeDecking,
          specs: [
            { label: "Application", value: "Decking" },
            { label: "Height range", value: "10 mm to 1000 mm with extension" },
          ],
          details: {
            overview:
              "Pedestals that support timber decking joists over paved surfaces or the ground for raised decking systems. Available in six height ranges, they can reach heights of up to 1000 mm with an extension.",
            images: [
              {
                src: Images.dakotaArkimadeDeckingInstalled,
                alt: "Arkimede pedestals supporting timber decking joists",
              },
              {
                src: Images.dakotaArkimadeDeckingPedestals,
                alt: "Arkimede decking pedestals",
              },
            ],
            groups: [
              { title: "Application", items: ["Timber decking"] },
              {
                title: "Adjustable heights",
                items: [
                  "10–20 mm",
                  "18–35 mm",
                  "35–60 mm",
                  "60–115 mm",
                  "115–220 mm",
                  "220–1000 mm (with extension)",
                ],
              },
            ],
          },
        },
        {
          id: "outdoor-drainage-channels",
          title: "Outdoor Drainage Channels",
          description: "Outdoor Drainage Channel Systems.",
          image: Images.dakotaOutdoorChannels,
          specs: [
            { label: "Materials", value: "Ductile iron, HDPE plastic" },
            { label: "Sizes", value: "100 × 15, 100 × 20, 100 × 26 cm" },
            { label: "Loading classes", value: "C-250, D-400" },
          ],
          details: {
            overview:
              "Exterior equipment drainage channel systems with ductile iron or HDPE plastic gratings and available in three size variations. Certified to EN 1433 Standard.",
            images: [
              {
                src: Images.dakotaOutdoorChannelProduct,
                alt: "Dakota outdoor drainage channel with black grating",
              },
              {
                src: Images.dakotaOutdoorChannelsDetail,
                alt: "Dakota outdoor drainage channels with different gratings",
              },
            ],
            groups: [
              {
                title: "Size (cm)",
                items: ["100 × 15", "100 × 20", "100 × 26"],
              },
              { title: "Class of loading", items: ["C-250", "D-400"] },
              { title: "Materials", items: ["Ductile iron", "HDPE plastic"] },
              { title: "Certification", items: ["EN 1433 certified"] },
            ],
          },
        },
        {
          id: "drainage-channels-grates",
          title:
            "Durable Drainage Channels for Indoor and Outdoor Areas",
          description:
            "Channel varieties available with different grating materials and design options.",
          image: Images.dakotaChannelsGrates,
          specs: [
            {
              label: "Materials",
              value: "Stainless steel, galvanized steel, plastic",
            },
            { label: "Sizes", value: "100 × 10, 100 × 15, 100 × 20 cm" },
            { label: "Loading classes", value: "A-125" },
          ],
          details: {
            overview:
              "Wave and slot stainless steel, galvanised steel or plastic drainage channel systems to resist A-125 loading.",
            images: [
              {
                src: Images.dakotaChannelsGratesDetail,
                alt: "Dakota drainage channels with steel grates",
              },
            ],
            groups: [
              {
                title: "Size (cm)",
                items: ["100 × 10", "100 × 15", "100 × 20"],
              },
              { title: "Class of loading", items: ["A-125"] },
              {
                title: "Grate materials",
                items: ["Stainless steel", "Galvanized steel", "Plastic"],
              },
            ],
          },
        },
        {
          id: "plastic-drainage-channels",
          title: "PVC drainage channels",
          description: "PVC drainage channel options supplied with compatible PVC grating.",
          image: Images.dakotaPlasticChannels,
          specs: [
            { label: "Materials", value: "PVC plastic, PVC grating" },
            { label: "Sizes", value: "100 × 10, 100 × 15, 100 × 20 cm" },
            { label: "Loading classes", value: "A-125" },
          ],
          details: {
            overview:
              "Matching PVC grates are installed on PVC drainage channels to meet an A-125 load rating for use in applications that demand an A-125 load rating.",
            images: [
              {
                src: Images.dakotaPlasticChannelProduct,
                alt: "Dakota plastic drainage channel with white PVC grating",
              },
              {
                src: Images.dakotaPlasticChannelsDetail,
                alt: "Dakota plastic drainage channels with PVC grating",
              },
            ],
            groups: [
              {
                title: "Size (cm)",
                items: ["100 × 10", "100 × 15", "100 × 20"],
              },
              { title: "Class of loading", items: ["A-125"] },
              { title: "Materials", items: ["PVC grating", "PVC plastic"] },
            ],
          },
        },
        {
          id: "pvc-catch-pits",
          title: "PVC Catch Pits & Gully Gratings",
          description:
            "Catch pit systems and matching grating components available in multiple square dimensions.",
          image: Images.dakotaCatchPits,
          specs: [
            { label: "Materials", value: "PVC" },
            {
              label: "Sizes",
              value: "20 × 20, 30 × 30, 40 × 40, 55 × 55, 70 × 70 cm",
            },
            { label: "Loading classes", value: "A-125" },
          ],
          details: {
            overview:
              "PVC catch pits come in 5 different square sizes and have compatible gully gratings and A-125 load rating.",
            images: [
              {
                src: Images.dakotaCatchPitsDetail,
                alt: "Dakota PVC catch pit, cover and gully grating",
              },
            ],
            groups: [
              {
                title: "Size (cm)",
                items: ["20 × 20", "30 × 30", "40 × 40", "55 × 55", "70 × 70"],
              },
              { title: "Class of loading", items: ["A-125"] },
              { title: "Material", items: ["PVC"] },
            ],
          },
        },
        {
          id: "tile-levelling-system",
          title: "Tile Levelling Solutions for Interior and Exterior Applications",
          description:
            "Tile installation accessories included in Dakota's product catalogue.",
          image: Images.dakotaTileLevelling,
          specs: [{ label: "Components", value: "Wedges, clips, cylinders" }],
          details: {
            overview:
              "Tile installation accessories that are intended to be used in combination to provide a smooth, even and level surface finish.",
            images: [
              {
                src: Images.dakotaTileLevellingDetail,
                alt: "Dakota tile levelling clips, cylinders and wedges",
              },
            ],
            groups: [
              { title: "Components", items: ["Wedges", "Clips", "Cylinders"] },
            ],
          },
        },
      ],
    },
    cta: {
      title: ["Explore Dakota's", "Product Solutions"],
      description:
        "Submit your product requirements and contact Al Ihsas General Trading LLC for enquiries and availability information.",
    },
  },
  keves: {
    brandId: "keves",
    seo: {
      title: "Scupper Drain System | Al Ihsas Roof Drainage Solutions UAE!",
      description:
        "Discover Al Ihsas roof drainage products with a durable cast iron body and aluminium grill, designed to support reliable water flow in building projects in UAE.",
    },
    hero: {
      title: ["Keves Roof", "Drainage Systems & Solutions"],
      description:
        "Efficient roof drainage with Keves scupper and dome drains with cast iron body and aluminium grilles.",
      imageAlt: "Building products on a tiled floor",
      darken: true,
    },
    about: {
      title: ["Roof & Terrace", "Drainage Solutions"],
      description:
        "Keves offers a range of 4-inch and 3-inch scupper and dome drains in a catalogue with cast iron bodies and long-lasting aluminium grill components. Browse the available products and their specifications to find the most suitable solution for your project requirements.",
      image: Images.kevesBrandAbout,
      imageAlt: "Keves dome drain and scupper drain",
      imageFit: "contain",
    },
    highlights: [
      {
        title: "Roof Drainage Product Selection",
        description: "Explore scupper and dome drain options within a single product range.",
        icon: "box",
      },
      {
        title: "Product Dimensions & Materials",
        description: "Find essential information about available sizes and materials.",
        icon: "document",
      },
      {
        title: "Enquiry & Assistance",
        description: "Connect with our team for product-related assistance.",
        icon: "chat",
      },
    ],
    catalogue: {
      title: "Browse Keves' Product Collection",
      description:
        "Check out the product range to see which products are available, their sizes, materials and technical specifications.",
      products: [
        {
          id: "scupper-drain",
          title: "Scupper Drain",
          description:
            "Scupper Drain System with Cast Iron Construction and Aluminium Grill.",
          image: Images.kevesScupperDrain,
          specs: [
            { label: "Sizes", value: "3″, 4″" },
            { label: "Materials", value: "Cast iron body, aluminium grill" },
          ],
          details: {
            overview:
              "Available in 3-inch and 4-inch sizes, these scupper drains have a cast iron body and an aluminium grill.",
            images: [
              {
                src: Images.kevesScupperDrain,
                alt: "Keves scupper drain",
              },
            ],
            groups: [
              { title: "Sizes", items: ["3″", "4″"] },
              {
                title: "Materials",
                items: ["Cast iron body", "Aluminium grill"],
              },
            ],
          },
        },
        {
          id: "dome-drain",
          title: "Dome Drain",
          description: "Dome-Shaped Drain with Cast Iron Body and Aluminium Cover.",
          image: Images.kevesDomeDrain,
          specs: [
            { label: "Sizes", value: "3″, 4″" },
            { label: "Materials", value: "Cast iron body, aluminium grill" },
          ],
          details: {
            overview:
              "Featuring a cast iron body and aluminium dome grille, these dome drains come in two sizes: 3-inch and 4-inch.",
            images: [{ src: Images.kevesDomeDrain, alt: "Keves dome drain" }],
            groups: [
              { title: "Sizes", items: ["3″", "4″"] },
              {
                title: "Materials",
                items: ["Cast iron body", "Aluminium grill"],
              },
            ],
          },
        },
      ],
    },
    cta: {
      title: ["Explore Keves", "Product Solutions"],
      description:
        "Submit your product requirements and contact Al Ihsas General Trading LLC for enquiries and availability information.",
    },
  },
  luxwares: {
    brandId: "luxwares",
    seo: {
      title: "Check Valve | Al Ihsas Trading & Drainage Solutions Provider",
      description:
        "Explore Al Ihsas product range, including reliable check valve solutions for stormwater drainage and building needs, sourced from trusted global brand partners.",
    },
    hero: {
      title: ["LuxWares Check Valves &", "Anti-Flooding Solutions"],
      description:
        "Discover LuxWares wastewater check valves and lockable anti-flooding valves from Torun Plastik, designed to prevent sewer backflow into buildings.",
      image: Images.luxwaresHero,
      imageAlt: "LuxWares locked anti flooding valve with water balance system",
      darken: true,
    },
    about: {
      title: ["Specialised Backflow Control for", "Wastewater Networks"],
      description:
        "The LuxWares range of PP check valves and locking anti-flooding valves is manufactured by Torun Plastik for use in wastewater systems. These products can help prevent sewage backup and keep mice and insects out. In addition, they have a removable top cover for easy cleaning and maintenance. Research products and their characteristics to determine the appropriate product for the project, including stormwater drainage applications.",
      image: Images.luxwaresBrandAbout,
      imageAlt:
        "LuxWares locked anti flooding valves with stainless steel and plastic flaps",
    },
    highlights: [
      {
        title: "Backflow Control Product Selection",
        description: "Explore check valves and anti-flooding products within one range.",
        icon: "box",
      },
      {
        title: "Technical Product Specifications",
        description: "Access product information, including sizes and material specifications.",
        icon: "document",
      },
      {
        title: "Product Consultation",
        description: "Reach out to us for enquiries and product-related support.",
        icon: "chat",
      },
    ],
    catalogue: {
      title: "Discover LuxWares Product Range",
      description:
        "Check out the product range to see which products are available, their sizes, materials and technical specifications.",
      products: [
        {
          id: "plastic-check-valve",
          title: "75 mm Plastic Check Valve",
          description:
            "Wastewater check valve designed to prevent sewer backflow, pest entry, and unpleasant odours.",
          image: Images.luxwaresCheckValve,
          specs: [
            { label: "Product code", value: "TP 1034" },
            { label: "Size", value: "Ø75 mm" },
            { label: "Material", value: "PP" },
          ],
          details: {
            overview:
              "A 75 mm PP wastewater check valve that is engineered to prevent sewer and infrastructure backflow, to keep mice and insects out of buildings, and to reduce unpleasant sewage odours. The top cover is removable to enable easy cleaning and maintenance.",
            images: [
              {
                src: Images.luxwaresCheckValve,
                alt: "LuxWares 75 mm plastic check valve",
              },
              {
                src: Images.luxwaresCheckValveDrawing,
                alt: "Technical drawing of the 75 mm check valve",
              },
            ],
            groups: [
              {
                title: "Product",
                items: ["Code: TP 1034", "Material: PP", "Weight: 470 g"],
              },
              {
                title: "Dimensions",
                items: [
                  "Inlet / outlet: Ø75 mm",
                  "Length: 240 mm",
                  "Height: 156 mm",
                ],
              },
              {
                title: "Packaging",
                items: [
                  "Inner carton quantity: 18",
                  "Package size: 440 × 540 × 410 mm",
                  "Package weight: 10 kg",
                ],
              },
              {
                title: "Practice areas",
                items: [
                  "Buildings and sites",
                  "Sports complexes, villas and mansions",
                  "Factory buildings",
                  "Building and related fields",
                ],
              },
            ],
          },
        },
        {
          id: "locked-anti-flooding-valve",
          title: "Locked Anti Flooding Valve",
          description:
            "Backflow protection valve equipped with an integrated water-level balancing component.",
          image: Images.luxwaresAntiFloodingValve,
          specs: [
            { label: "Flap options", value: "Stainless steel, plastic" },
            { label: "Feature", value: "Water balance system" },
          ],
          details: {
            overview:
              "This lockable anti-flooding valve reliably protects plumbing systems from backflows. It contains an inbuilt water balancing mechanism (spirit level), which helps in correct levelling for installation, and can be provided with either a stainless steel or plastic flap.",
            images: [
              {
                src: Images.luxwaresAntiFloodingValveBalance,
                alt: "LuxWares locked anti flooding valve with water balance system",
              },
              {
                src: Images.luxwaresAntiFloodingValveFlaps,
                alt: "Anti flooding valves with stainless steel and plastic flaps",
              },
            ],
            groups: [
              {
                title: "Flap options",
                items: ["Stainless steel flap", "Plastic flap"],
              },
              {
                title: "Features",
                items: ["Lockable cover", "Water balance system"],
              },
            ],
          },
        },
      ],
    },
    cta: {
      title: ["Explore LuxWares", "Product Solutions"],
      description:
        "Submit your product requirements and contact Al Ihsas General Trading LLC for enquiries and availability information.",
    },
  },
};
