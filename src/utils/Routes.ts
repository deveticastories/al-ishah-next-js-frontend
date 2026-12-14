export const Routes = {
  home: "/",
  about: "/about",
  products: "/products",
  contact: "/contact",
  // Jumps straight to the "Send Us An Enquiry" form on the contact page
  enquiry: "/contact#enquiry",
  brand: (brandId: string) => `/products/${brandId}`,
} as const;
