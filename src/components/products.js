export const BRAND = "Magraa";

export const PRODUCTS = [
  {
    name: "Footwear Fittings",
    items: [
      "Footwear Buckles",
      "Footwear Ornaments",
      "Footwear Logo / Branding Plates",
      { name: "Rivets & Studs", slug: "footwear-rivets-studs" },
      "Lace Holders",
      "Trimms",
    ],
  },
  {
    name: "Leather Goods Fittings",
    items: [
      "Adjuster Buckle",
      "Circular / Flat Rings",
      "D Rings",
      "Eliptical Ring (ER)",
      "Oval Rings",
      "Handle Holders",
      "Rectangular Rings",
      "Slider & Roller Buckles",
      "H Buckles",
      "Leather Trimms",
      "End Tip",
      "Plastic Hook",
      { name: "Rivets & Studs", slug: "leather-rivets-studs" },
      "Dog Hooks",
    ],
  },
  {
    name: "Belt Bukles",
    items: ["Belt Buckles", "Reversible Buckles", { name: "Trimms", slug: "belt-bukles-trimms" }],
  },
  {
    name: "Metal Fittings",
    items: [
      "Adjuster Buckle (Metal Fittings)",
      "Circular / Flatrings",
      { name: "D Rings", slug: "metal-d-rings" },
      "Elliptical / Oval Rings",
            { name: "Handle Holder", slug: "metal-handle-holder" },
          { name: "Slider & Roller Buckles", slug: "metal-slider-roller-buckles" },
      "Loops",
      { name: "Suspender Buckles", slug: "metal-suspender-buckles" },
      { name: "End Tip", slug: "metal-end-tip" },
      { name: "Trims", slug: "metal-trims" },
    ],
  },
  {
    name: "Logo Plates and Badges",
    items: ["Badges / Enamel Plates", "Branding Logo Plates"],
  },
  {
    name: "Rivets and Studs",
    items: ["Rivets and Studs"],
  },
  {
    name: "Zipp Pullers",
    items: ["Plain / Design Pullers (Metal)", "Rubber Pullers (Plastic)"],
  },
  {
    name: "Buttons",
    items: [
      "Metal Buttons",
      "Polymer Buttons",
      "Logo / Engraved Buttons",
      "Special Effect / Combination Buttons",
      "Jeans Button",
      "Rubber Button (Soft)",
      "Nylon / Electroplated Buttons",
    ],
  },
  {
    name: "Polymer Buckles",
    items: ["D Rings (Polymer)", "Buckles (Polymer)"],
  },
  {
    name: "Garment Accesseries",
    items: [
      "Single / Two Hole Stoppers",
      "Rope Ends / Bell Stoppers",
      "Beads & Toggles",
    { name: "Suspender Buckles", slug: "garment-suspender-buckles" },
    { name: "Buttons", slug: "garment-buttons" },
      "Blazer Pins",
    { name: "Trimms", slug: "garment-trimms" },
    ],
  },
  {
    name: "Key Holders",
    items: ["Key Fob Links", "Key Holders"],
  },
];

export const slug = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Item string ho ya object ({ name, slug }), dono ke liye kaam karta hai
export const itemName = (item) =>
  typeof item === "string" ? item : item.name;

export const itemSlug = (item) =>
  typeof item === "string" ? slug(item) : item.slug;
