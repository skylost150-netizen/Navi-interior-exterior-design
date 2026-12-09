// ──────────────────────────────────────────────────────────
//  Shop details – edit here and the whole website updates.
// ──────────────────────────────────────────────────────────
export const SHOP = {
  name: "Navi",
  fullName: "Navi Interior & Exterior Designer",
  tagline: "Interior & Exterior Designer",
  addressLines: ["Near Kisan Chowk, Near J.P. School", "Kaptanganj (Kaptainganj), Kushinagar", "Uttar Pradesh – 274301"],
  addressOneLine: "Near Kisan Chowk, Near J.P. School, Kaptanganj, Uttar Pradesh 274301",
  mapsLink: "https://maps.app.goo.gl/msBdojgSj91DdZDK6",
  mapsEmbed:
    "https://maps.google.com/maps?q=Navi+interior+%26+Exterior+Designer,+Kaptanganj,+Uttar+Pradesh+274301&z=16&output=embed",
  // Add the shop's number here (digits only, with country code, e.g. "919876543210").
  // When filled, the Call / WhatsApp buttons switch on automatically.
  phone: "",
};

import { IMG } from "./images";
export const img = (name: string) => IMG[name];

export type Service = {
  no: string;
  title: string;
  kind: "Interior" | "Exterior";
  text: string;
  points: string[];
  image: string;
};

export const SERVICES: Service[] = [
  {
    no: "I",
    title: "Living & Drawing Rooms",
    kind: "Interior",
    text: "The room guests see first. We plan seating, TV wall, lighting and colour so it looks grand but still feels like home.",
    points: ["TV unit & feature wall", "Wall moulding & panelling", "Curtains & soft furnishing", "Layered lighting plan"],
    image: "ceiling-parquet.jpg",
  },
  {
    no: "II",
    title: "False Ceiling & Lighting",
    kind: "Interior",
    text: "Cove lights, coffered patterns and chandelier points – the ceiling is where a modern-classic room really shows itself.",
    points: ["POP / gypsum ceilings", "Cove & profile lighting", "Chandelier & pendant points", "Warm, glare-free layouts"],
    image: "living-2.jpg",
  },
  {
    no: "III",
    title: "Bedrooms & Wardrobes",
    kind: "Interior",
    text: "Quiet rooms made for rest. Padded headboards, back-lit panels and wardrobes that are measured to your clothes, not a catalogue.",
    points: ["Upholstered headboard walls", "Full-height wardrobes", "Dressing & study corners", "Kids' and guest rooms"],
    image: "bedroom-tufted.jpg",
  },
  {
    no: "IV",
    title: "Kitchen & Dining",
    kind: "Interior",
    text: "Practical kitchens with smart storage, easy-clean surfaces and a dining space that works for daily meals and festival gatherings.",
    points: ["Modular kitchen layouts", "Counter & backsplash selection", "Dining furniture planning", "Pooja & utility units"],
    image: "kitchen-dining.jpg",
  },
  {
    no: "V",
    title: "Exterior & Elevation",
    kind: "Exterior",
    text: "A home or shop front that stands out on the street – elevation design, cladding, gate, boundary wall and outdoor lighting.",
    points: ["Front elevation design", "Cladding & texture finishes", "Gate, boundary & signage", "Facade & garden lighting"],
    image: "exterior-2.jpg",
  },
];

export const GALLERY = [
  { src: "hero-living.jpg", cat: "Living", title: "Gold drapes & marble floor", span: "row-span-2" },
  { src: "bedroom-tufted.jpg", cat: "Bedroom", title: "Tufted headboard wall", span: "" },
  { src: "exterior-1.jpg", cat: "Exterior", title: "Timber & stone elevation", span: "" },
  { src: "panelling-sofa.jpg", cat: "Living", title: "White wall moulding", span: "row-span-2" },
  { src: "kitchen-dining.jpg", cat: "Kitchen", title: "Bright kitchen & dining", span: "" },
  { src: "bedroom-warm.jpg", cat: "Bedroom", title: "Coffered ceiling bedroom", span: "" },
  { src: "exterior-2.jpg", cat: "Exterior", title: "Evening facade lighting", span: "row-span-2" },
  { src: "dining-classic.jpg", cat: "Kitchen", title: "Classic dining hall", span: "" },
  { src: "living-2.jpg", cat: "Living", title: "Ceiling detail & parquet", span: "" },
  { src: "bedroom-wall.jpg", cat: "Bedroom", title: "Back-lit wall panel", span: "" },
  { src: "exterior-3.jpg", cat: "Exterior", title: "Modern villa at dusk", span: "" },
] as const;

export const STEPS = [
  { t: "Meet & talk", d: "Visit our studio or ask us to come to your site. Tell us how you live, your budget and what you like." },
  { t: "Measure & plan", d: "We measure every wall and draw a layout so furniture, storage and light are placed correctly." },
  { t: "Design & choose", d: "You see the look, colours and materials – samples in hand – before anything is made." },
  { t: "Clear estimate", d: "A written, item-wise estimate. You know what is included, so there are no surprise bills." },
  { t: "Build & finish", d: "Carpentry, ceiling, paint and lighting are executed under supervision, then handed over clean." },
];

export const FAQ = [
  {
    q: "What does “modern classic” actually mean?",
    a: "It is a calm mix of old and new: elegant details like wall moulding, brass accents and soft curves, but with clean lines, neutral colours and practical furniture. Rooms look rich, not heavy.",
  },
  {
    q: "Do you work on small homes and shops, or only big projects?",
    a: "Both. A single bedroom, a shop front or a full house – we plan the work around your space and budget.",
  },
  {
    q: "Can you do only the exterior, or only one room?",
    a: "Yes. You can book just the elevation, just a false ceiling, a kitchen, or the complete interior and exterior together.",
  },
  {
    q: "How much will it cost?",
    a: "It depends on the size, materials and finish you pick. After the site visit we give a written, item-wise estimate so you can compare and decide, with options for different budgets.",
  },
  {
    q: "How long does a project take?",
    a: "A single room is usually quicker than a full home. We share a timeline together with the estimate and keep you updated while work is going on.",
  },
  {
    q: "Do you visit sites outside Kaptanganj?",
    a: "Please ask us – we are based near Kisan Chowk, Kaptanganj and can discuss projects in nearby towns of Kushinagar district.",
  },
];

export const PALETTE = [
  { name: "Ivory Plaster", hex: "#f2ebdd" },
  { name: "Antique Brass", hex: "#a98450" },
  { name: "Deep Forest", hex: "#26362e" },
  { name: "Walnut", hex: "#5a3d2b" },
  { name: "Warm Stone", hex: "#cdbfa6" },
];
