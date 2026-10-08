/* Business facts. Source of truth: doc/brand.md — change them there first. */

export const CONTACT = {
  phone: "(236) 660-7227",
  tel: "tel:+12366607227",
  email: "autospakelowna@gmail.com",
  address: "715 Evans Ct, Kelowna, BC V1X 6G4",
  maps: "https://maps.app.goo.gl/qfECSqDgwQ8Q48AL8",
  instagram: "https://www.instagram.com/auto_spa_kelowna/",
  handle: "@auto_spa_kelowna",
  booking: "https://api.leadconnectorhq.com/widget/booking/ZFGEnkafoIW5H7sk9z6W",
};

export const HOURS = [
  ["MON – FRI", "7AM – 8PM"],
  ["SATURDAY", "10AM – 4PM"],
  ["SUNDAY", "CLOSED"],
] as const;

export const AREAS = ["Kelowna", "West Kelowna", "Lake Country", "Peachland", "Vernon"];

export const READINGS = [
  ["VEHICLES PROTECTED", "500+"],
  ["GOOGLE RATING", "5.0"],
  ["COATING HARDNESS", "9H+"],
  ["WARRANTY, IN WRITING", "3–10 yr"],
] as const;

export const VEHICLE_CLASSES = ["SUV / SEDAN", "TRUCK", "3-ROW / LARGER"] as const;

export const PACKAGES = [
  {
    name: "Express Refresh",
    kind: "Maintenance detail",
    prices: [280, 320, 340],
    blurb: "Routine upkeep, inside and out. Clean, fresh, protected.",
    interior: ["Full vacuum, floors, seats, trunk", "All surfaces wiped", "Interior glass", "Door jambs", "Floor mats", "Light stain removal", "UV protectant on plastics"],
    exterior: ["Hand wash", "Rims and tires", "Tire shine", "Exterior glass", "Spray wax", "Door jambs"],
  },
  {
    name: "Premium Revival",
    kind: "Deep restoration clean",
    prices: [350, 380, 400],
    blurb: "A deeper clean that restores, not just refreshes.",
    popular: true,
    interior: ["Everything in Express", "Carpet and seat shampoo", "Steam clean", "Pet hair removal", "Leather clean and condition", "Vents and cracks", "Odour treatment"],
    exterior: ["Everything in Express", "Iron remover", "Clay bar", "Engine bay wipe", "Trim restoration", "Paint decontamination", "Premium sealant"],
  },
  {
    name: "Ultimate Showroom",
    kind: "Complete restoration",
    prices: [399, 420, 450],
    blurb: "Machine polish included. The finish you picked the car for.",
    interior: ["Everything in Premium", "Full interior restoration", "Steam sanitising", "Headliner spot clean", "Premium leather treatment", "Fragrance finish"],
    exterior: ["Everything in Premium", "Full machine polish", "Swirl and scratch reduction", "Gloss enhancement", "Premium paint sealant", "Ceramic spray protection"],
  },
];

export const COATINGS = [
  { years: 3, name: "Essential", from: 999, note: "A robust 9H layer with strong water behaviour." },
  { years: 5, name: "Elite", from: 1199, note: "More thickness, more gloss, better chemical resistance.", popular: true },
  { years: 7, name: "Pro Shield", from: 1399, note: "A sacrificial layer built for years of Okanagan weather." },
  { years: 10, name: "Ultimate Guard", from: 1599, note: "Lifetime-grade. The clear coat stays perfected." },
];

export const CORRECTION = [
  { step: "1-STEP", name: "Single-stage polish", note: "Light swirls, gloss.", price: "Included with coatings · $499 alone" },
  { step: "2-STEP", name: "Compound + refine", note: "Deeper scratches, oxidation.", price: "+$250 on a coating" },
  { step: "3-STEP", name: "Cut, level, jewel", note: "A true mirror.", price: "+$500 on a coating" },
];

export const ADDONS = [
  { name: "Pet hair", price: "$25–75+" },
  { name: "Salt removal", price: "$50+" },
  { name: "Seat extraction", price: "$40+ / seat" },
  { name: "Headlights", price: "$60 / pair" },
  { name: "Engine bay", price: "$50–100" },
  { name: "Ozone odour", price: "$75" },
  { name: "Sap & tar", price: "$25–75" },
  { name: "Scratch polish", price: "$75+ / panel" },
  { name: "Leather coating", price: "$100" },
  { name: "Fabric guard", price: "$75" },
  { name: "Excess dirt", price: "$25–75+" },
  { name: "Ceramic coating", price: "from $950" },
];

export const TINT = [
  { name: "Ceramic", tier: "PERFORMANCE", points: ["Up to 99% UV blocked", "Cooler cabin", "Interior fade protection", "Signal-safe, no GPS or radio loss"] },
  { name: "Nano Ceramic", tier: "SIGNATURE", points: ["Maximum heat rejection", "Zero haze or distortion", "Less glare at night", "Fade resistant, luxury finish"] },
];

export const SPECIALTY = [
  { name: "Truck & off-road", points: ["Heavy decontamination", "9H+ on panels and bed", "Arches and undercarriage", "Interior deep clean"] },
  { name: "Marine", points: ["Gel-coat compounding", "Marine-grade UV barrier", "Hull oxidation removal", "Cabin deep clean"] },
  { name: "RV & trailer", points: ["Fibreglass oxidation correction", "Full-length ceramic seal", "Roof and awning treatment", "Fabric guard inside"] },
];

/* Shield configurator — estimate only; formula to be confirmed by the shop (brand.md §5). */
export const SHIELD = {
  vehicles: [
    { label: "COUPE / HATCH", base: 600 },
    { label: "SEDAN", base: 750 },
    { label: "SMALL SUV", base: 850 },
    { label: "TRUCK / LARGE SUV", base: 1050 },
  ],
  terms: [
    { label: "3 YR", name: "Essential", add: 300 },
    { label: "5 YR", name: "Elite", add: 450 },
    { label: "7 YR", name: "Pro Shield", add: 550 },
    { label: "10 YR", name: "Ultimate Guard", add: 650 },
  ],
  correction: [
    { label: "1-STEP", add: 99 },
    { label: "2-STEP", add: 400 },
    { label: "3-STEP", add: 650 },
  ],
};

const U = "https://images.unsplash.com/photo-";
const Q = "?fit=crop&w=1600&q=80"; // ponytail: pre-sized source; raw originals time out the optimizer

export const PHOTOS = {
  hero: `${U}1567808291548-fc3ee04dbcf0${Q}`,
  work: [
    { src: `${U}1552519507-da3b142c6e3d${Q}`, alt: "Sports car under shop lighting", caption: "CERAMIC · TWO-STAGE CORRECTION", h: 440 },
    { src: `${U}1503376780353-7e6692767b70${Q}`, alt: "Black coupe on a dark floor", caption: "PAINT CORRECTION · GLOSS BLACK", h: 540 },
    { src: `${U}1555215695-3004980ad54e${Q}`, alt: "Sedan front three-quarter", caption: "WINDOW TINT · NANO CERAMIC 35%", h: 480 },
    { src: `${U}1580273916550-e323be2ae537${Q}`, alt: "Luxury car detail", caption: "PPF · FULL FRONT", h: 400 },
    { src: `${U}1544636331-e26879cd4d9b${Q}`, alt: "Performance car in low light", caption: "ULTIMATE SHOWROOM · PREP", h: 520 },
  ],
};
