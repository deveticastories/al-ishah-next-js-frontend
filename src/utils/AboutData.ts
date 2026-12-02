export const ABOUT_INTRO =
  "We connect quality products for building and drainage from trusted brands and suppliers, helping businesses to meet their sourcing needs with confidence. Our objective is to be a world-class general trading and distributing company in the Middle East through technology and innovation, supporting building material companies with reliable access to products and long-term partnerships.";

export const ABOUT_STATS = {
  products: { value: "1000+", label: "Products Supplied" },
  clients: { value: "500+", label: "Happy Clients" },
} as const;

export type ValueIcon = "shield" | "handshake" | "globe" | "user";

export const COMPANY_VALUES: { label: string; icon: ValueIcon }[] = [
  { label: "Quality Commitment", icon: "shield" },
  { label: "Trust & Confidence", icon: "handshake" },
  { label: "Global Sourcing Network", icon: "globe" },
  { label: "Customer Satisfaction", icon: "user" },
];

export const VISION_MISSION = [
  {
    title: "Our Vision",
    description:
      "To build our reputation as a leading player in the Middle East through a wide selection of building materials, technological advances, innovation and quality product and service.",
  },
  {
    title: "Our Mission",
    description:
      "To establish a solid supply chain that provides quality products, great service and customer satisfaction, and enhances the business, sales and relationship-building.",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Extensive Product Range",
    description:
      "We offer a wide choice of products from well-known brands that meet multiple business requirements.",
  },
  {
    title: "Global Supplier Partnerships",
    description:
      "Our products are sourced and manufactured across Asia, the Middle East, and Europe, connecting our customers with products from different regions.",
  },
  {
    title: "Quality Assurance Standards",
    description:
      "In our sourcing and distribution method we specialise in quality and product standards.",
  },
  {
    title: "Client-Oriented Service",
    description:
      "We will ensure high quality customer service and make good business contacts through the development of trust and understanding of our customers’ needs.",
  },
];
