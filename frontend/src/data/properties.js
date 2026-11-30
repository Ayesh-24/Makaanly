// Sample property listings for Pakpattan (demo data — clearly labelled in the UI).
// Real listings come from verified agents (see backend API).

export const CATEGORIES = ["house", "plot", "shop", "office"];

export const AREAS = [
  "Al Fareed Garden",
  "Main Bazaar",
  "Grain Market",
  "College Road",
  "Circular Road",
  "Mandi Road",
  "Sahiwal Road",
  "Farid Town",
  "Model Town",
  "Railway Road",
];

export const SAMPLE_PROPERTIES = [
  {
    id: "sample-1",
    title: "5 Marla House — Al Fareed Garden",
    category: "house",
    purpose: "sale",
    price: 8500000,
    area: 5,
    areaUnit: "Marla",
    beds: 3,
    baths: 2,
    location: "Al Fareed Garden, Pakpattan",
    description:
      "Beautiful 5 Marla house in Al Fareed Garden with 3 bedrooms, 2 bathrooms, a drawing room and a spacious kitchen. Solid construction, all utilities available, near school and market. Clear title, ready to transfer.",
    agentName: "Sample Agent",
    agentPhone: "923348470113",
    verified: true,
    sample: true,
    images: ["/samples/sample-1.jpg"],
    gradient: "linear-gradient(150deg,#bbd8c2,#5b8f6e)",
  },
  {
    id: "sample-2",
    title: "10 Marla Plot — Main Road",
    category: "plot",
    purpose: "sale",
    price: 4200000,
    area: 10,
    areaUnit: "Marla",
    beds: 0,
    baths: 0,
    location: "Sahiwal Road, Pakpattan",
    description:
      "Prime 10 Marla residential plot on the main road with clear title. Ideal for building your dream home or for investment. All development charges paid, possession ready.",
    agentName: "Sample Agent",
    agentPhone: "923348470113",
    verified: true,
    sample: true,
    images: ["/samples/sample-2.jpg"],
    gradient: "linear-gradient(150deg,#f3d9ae,#c98f3d)",
  },
  {
    id: "sample-3",
    title: "Shop — Grain Market Area",
    category: "shop",
    purpose: "rent",
    price: 25000,
    area: 1.5,
    areaUnit: "Marla",
    beds: 0,
    baths: 1,
    location: "Grain Market, Pakpattan",
    description:
      "Well-located shop in the busy Grain Market area, suitable for any retail business. Shutter fitted, high footfall, available for immediate rent.",
    agentName: "Sample Agent",
    agentPhone: "923348470113",
    verified: true,
    sample: true,
    images: ["/samples/sample-3.jpg"],
    gradient: "linear-gradient(150deg,#a8d3de,#3d7f96)",
  },
  {
    id: "sample-4",
    title: "3 Marla House — College Road",
    category: "house",
    purpose: "rent",
    price: 18000,
    area: 3,
    areaUnit: "Marla",
    beds: 2,
    baths: 1,
    location: "College Road, Pakpattan",
    description:
      "Neat 3 Marla house near College Road, perfect for a small family. 2 bedrooms, 1 bathroom, kitchen and a small courtyard. Peaceful street, near college and hospital.",
    agentName: "Sample Agent",
    agentPhone: "923348470113",
    verified: true,
    sample: true,
    images: ["/samples/sample-4.jpg"],
    gradient: "linear-gradient(150deg,#c2d8bb,#6e9f5b)",
  },
  {
    id: "sample-5",
    title: "Office Space — Circular Road",
    category: "office",
    purpose: "rent",
    price: 35000,
    area: 4,
    areaUnit: "Marla",
    beds: 0,
    baths: 1,
    location: "Circular Road, Pakpattan",
    description:
      "Bright office space on Circular Road with 2 rooms, reception area and attached bath. Ideal for a clinic, academy or small office. Parking available.",
    agentName: "Sample Agent",
    agentPhone: "923348470113",
    verified: true,
    sample: true,
    images: ["/samples/sample-5.jpg"],
    gradient: "linear-gradient(150deg,#d3c2e8,#7c5ba8)",
  },
  {
    id: "sample-6",
    title: "1 Kanal Plot — Model Town",
    category: "plot",
    purpose: "sale",
    price: 16000000,
    area: 1,
    areaUnit: "Kanal",
    beds: 0,
    baths: 0,
    location: "Model Town, Pakpattan",
    description:
      "1 Kanal corner plot in Model Town, one of Pakpattan's best residential areas. Wide road, all facilities nearby, clear documents. A rare opportunity for builders and investors.",
    agentName: "Sample Agent",
    agentPhone: "923348470113",
    verified: true,
    sample: true,
    images: ["/samples/sample-6.jpg"],
    gradient: "linear-gradient(150deg,#e8d9ae,#a8893d)",
  },
];

export function formatPrice(price, purpose) {
  const n = Number(price) || 0;
  let text;
  if (n >= 10000000) text = `PKR ${(n / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  else if (n >= 100000) text = `PKR ${(n / 100000).toFixed(1).replace(/\.0$/, "")} Lac`;
  else if (n >= 1000) text = `PKR ${Math.round(n / 1000)}k`;
  else text = `PKR ${n.toLocaleString("en-PK")}`;
  return purpose === "rent" ? `${text} / month` : text;
}

// Tiny demo "AI" description writer (template based).
// The backend can call a real AI API when a key is configured.
export function generateDescription({ title, category, purpose, price, area, areaUnit, beds, baths, location }) {
  const priceText = formatPrice(price, purpose);
  const bits = [];
  if (beds) bits.push(`${beds} bedroom${beds > 1 ? "s" : ""}`);
  if (baths) bits.push(`${baths} bathroom${baths > 1 ? "s" : ""}`);
  const features = bits.length ? ` with ${bits.join(" and ")}` : "";
  const kind = { house: "house", plot: "plot", shop: "shop", office: "office space" }[category] || "property";
  return `${title} — a ${area} ${areaUnit} ${kind} in ${location}${features}. ${
    purpose === "rent" ? "Available for rent" : "For sale"
  } at ${priceText}. Solid construction, clear documents and all basic utilities available. Ideal location near market, school and main road. Contact the verified agent on WhatsApp for a visit.`;
}
