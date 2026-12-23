export const BRAND = "Magraa";

export const PRODUCTS = [
  { name: "Belt Buckles" },
  { name: "Adjustable Belt Buckles" },
  { name: "Dog Hooks" },
  { name: "Footwear Fittings" },
  { name: "Branding Badges" },
  { name: "Plastic Fittings" },
  { name: "Blazer Pins" },
  { name: "Zip Pullers" },
  { name: "Trims" },
  { name: "Isofix Buttons" },
  { name: "Metal / Plastic Buttons" },
  { name: "Toggles" },
  { name: "Belt Keepers" },
  { name: "Lace Holder / Studs" },
];

export const slug = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")  // "/" aur baaki symbols bhi "-" ban jayenge
    .replace(/^-+|-+$/g, "");     // start/end ke extra "-" hata do