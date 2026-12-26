/**
 * Single source of truth for the verified business information and the
 * structured content used across the Victory Clearing Agency website.
 * Nothing in this file should claim experience figures, certifications,
 * reviews, tracking or services that the business has not confirmed.
 */

export type IconKey =
  | "clock"
  | "fileCheck"
  | "truck"
  | "pin"
  | "shield"
  | "route"
  | "heart"
  | "headset"
  | "ship"
  | "container"
  | "clipboard"
  | "package"
  | "phone"
  | "mail"
  | "chat"
  | "copy"
  | "send"
  | "check"
  | "arrowUpRight"
  | "arrowRight"
  | "arrowLeft"
  | "chevronLeft"
  | "chevronRight"
  | "chevronDown"
  | "plus"
  | "minus"
  | "close"
  | "menu"
  | "globe"
  | "anchor"
  | "compass"
  | "quote";

export const SITE = {
  name: "Victory Clearing Agency",
  shortName: "Victory",
  /** Canonical origin — update this single value if the live domain differs. */
  url: "https://www.victoryclearingagency.rw",
  description:
    "Victory Clearing Agency provides customs clearance, freight forwarding and cargo transportation services from the port of loading to the customer's final destination — operating in Kigali and at Rusumo Border, Rwanda.",
  phoneDisplay: "+250 782 553 159",
  phoneHref: "tel:+250782553159",
  whatsappNumber: "250782553159",
  whatsappDisplay: "+250 782 553 159",
  email: "egidembananayo097@gmail.com",
  emailHref: "mailto:egidembananayo097@gmail.com",
  hours: "24 hours a day, Monday to Sunday",
  hoursShort: "24/7 · Monday to Sunday",
  country: "Rwanda",
  slogan: "Dear customers, we depend on you. Your satisfaction is our passion.",
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello Victory Clearing Agency, I would like to ask about your customs clearance, freight forwarding and cargo transportation services.";

export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${SITE.whatsappNumber}`;
  return message && message.trim() ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoUrl(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${SITE.email}${query ? `?${query}` : ""}`;
}

/* ------------------------------------------------------------------ */
/* Navigation                                                         */
/* ------------------------------------------------------------------ */

export type NavLink = { label: string; to: string; match: string; exact?: boolean };

export const NAV_LINKS: NavLink[] = [
  { label: "Home", to: "/", match: "/", exact: true },
  { label: "About Us", to: "/about", match: "/about" },
  { label: "Services", to: "/services", match: "/services" },
  { label: "Our Process", to: "/process", match: "/process" },
  { label: "Contact", to: "/contact", match: "/contact" },
];

/* ------------------------------------------------------------------ */
/* Locations                                                          */
/* ------------------------------------------------------------------ */

export type LocationInfo = {
  id: string;
  name: string;
  short: string;
  role: string;
  description: string;
  support: string[];
};

export const LOCATIONS: LocationInfo[] = [
  {
    id: "kigali",
    name: "Kigali, Rwanda",
    short: "Kigali",
    role: "Corporate & customer enquiries",
    description:
      "Our corporate and customer enquiry location, where importers, exporters and individuals can discuss customs clearance, freight forwarding and cargo transportation requirements.",
    support: ["Customs clearance support", "Freight forwarding coordination", "Cargo transportation arrangements"],
  },
  {
    id: "rusumo",
    name: "Rusumo Border, Rwanda",
    short: "Rusumo Border",
    role: "Border-area customs clearance & cargo coordination",
    description:
      "Our presence at Rusumo Border, supporting border-area customs clearance and cargo coordination for goods moving through the border.",
    support: ["Border-area clearance support", "Cargo coordination", "Transport coordination"],
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                           */
/* ------------------------------------------------------------------ */

export type ServiceSlug = "customs-clearance" | "freight-forwarding" | "cargo-transportation";

export type ServiceSupport = { icon: IconKey; title: string; text: string };

export type Service = {
  slug: ServiceSlug;
  name: string;
  badge: string;
  href: string;
  /** Query value used to preselect the service in the quote form. */
  query: string;
  summary: string;
  heroHeading: string;
  heroDescription: string;
  pageTitle: string;
  pageDescription: string;
  image: string;
  imageAlt: string;
  heroImage: string;
  heroImageAlt: string;
  intro: string[];
  support: ServiceSupport[];
  share: string[];
  audience: string[];
  note: string;
};

export const SERVICES: Service[] = [
  {
    slug: "customs-clearance",
    name: "Customs Clearance",
    badge: "Clearance support",
    href: "/services/customs-clearance",
    query: "customs-clearance",
    summary:
      "Support with customs clearance processes and the documentation required to move goods through customs.",
    heroHeading: "Customs Clearance Services in Rwanda",
    heroDescription:
      "Support with customs clearance processes and the documentation required to move goods through customs — with a presence in Kigali and at Rusumo Border.",
    pageTitle: "Customs Clearance Services in Rwanda",
    pageDescription:
      "Victory Clearing Agency provides customs clearance support in Kigali and at Rusumo Border, helping importers, exporters and individuals with the documentation and processes required to move goods through customs.",
    image: "service-customs",
    imageAlt: "Illustrative photograph of a cargo inspection warehouse with an officer reviewing documents beside an open container.",
    heroImage: "service-customs",
    heroImageAlt: "A customs operations officer with a clipboard checks cargo at an open shipping container inside a warehouse.",
    intro: [
      "Moving goods across a border starts with the right paperwork and a clear understanding of the process. Victory Clearing Agency helps importers, exporters and individuals organise the customs clearance steps required for their cargo.",
      "Our team supports you with the documentation and follow-up needed to move goods through customs, with a presence in Kigali and at Rusumo Border. Every consignment is different, so we discuss your cargo first and confirm the scope of support with you before work begins.",
    ],
    support: [
      {
        icon: "clipboard",
        title: "Documentation review",
        text: "We look through the documents you hold — such as invoices, packing lists and transport documents — and help identify what is needed for your consignment.",
      },
      {
        icon: "fileCheck",
        title: "Clearance process support",
        text: "Support with the customs clearance formalities and paperwork required to move your goods through customs.",
      },
      {
        icon: "pin",
        title: "Kigali & Rusumo Border coordination",
        text: "Coordination from our customer enquiry base in Kigali and our presence at Rusumo Border, depending on where your cargo is entering or leaving.",
      },
      {
        icon: "headset",
        title: "Clear communication",
        text: "We keep you updated on the next steps and on what is still outstanding, so you know what is happening with your file.",
      },
    ],
    share: [
      "What the goods are (cargo description)",
      "Quantity, weight or volume if known",
      "Country of origin and destination",
      "Any invoices, packing lists or transport documents you already hold",
      "The timeline you are working towards",
    ],
    audience: [
      "Importers and exporters",
      "Businesses importing commercial goods",
      "Individuals requiring customs clearance",
      "Cross-border traders",
    ],
    note: "Clearance requirements depend on the nature of the goods and the applicable procedures. We will discuss your shipment with you and confirm the support required before any work starts.",
  },
  {
    slug: "freight-forwarding",
    name: "Freight Forwarding",
    badge: "Freight coordination",
    href: "/services/freight-forwarding",
    query: "freight-forwarding",
    summary:
      "Coordinated freight forwarding services to help move cargo from its point of origin toward its final destination.",
    heroHeading: "Freight Forwarding Services in Rwanda",
    heroDescription:
      "Coordinated freight forwarding to help move your cargo from its point of origin toward its final destination, with clear communication at every stage.",
    pageTitle: "Freight Forwarding Services in Rwanda",
    pageDescription:
      "Victory Clearing Agency offers coordinated freight forwarding services in Rwanda, helping importers, exporters and businesses move cargo from its point of origin toward its final destination.",
    image: "service-freight",
    imageAlt: "Illustrative photograph of a container terminal with stacked shipping containers and gantry cranes at dusk.",
    heroImage: "service-freight",
    heroImageAlt: "Container terminal at twilight with stacked shipping containers, gantry cranes and a docked container ship.",
    intro: [
      "Freight forwarding brings together several moving parts: carriers, terminals, documents and handovers. Victory Clearing Agency helps coordinate these steps so that your cargo can continue its journey from the point of origin toward its final destination.",
      "We work alongside the carriers and service providers involved in your shipment, keeping the different stages connected and keeping you informed along the way. The right arrangement depends on your cargo, its route and your requirements — so we start by understanding them.",
    ],
    support: [
      {
        icon: "ship",
        title: "Origin-to-destination planning",
        text: "We help map out the movement of your cargo and the coordination needed at each stage, from loading to arrival.",
      },
      {
        icon: "route",
        title: "Carrier & service-provider coordination",
        text: "We help connect the carriers, terminals and other service providers involved in moving your goods.",
      },
      {
        icon: "clipboard",
        title: "Documentation coordination",
        text: "We help keep the paperwork that accompanies your cargo aligned with the transport and clearance steps.",
      },
      {
        icon: "headset",
        title: "Shipment follow-up",
        text: "We follow up on the arrangements discussed and keep you informed of progress and the next steps.",
      },
    ],
    share: [
      "Cargo type, quantity and weight or volume",
      "Port or country of loading",
      "Final destination in Rwanda",
      "The timeline you have in mind",
      "Any shipping documents already available",
    ],
    audience: [
      "Importers and exporters",
      "Freight and logistics customers",
      "Businesses importing commercial goods",
      "Businesses operating across borders",
    ],
    note: "Freight movements rely on carriers, terminals and other service providers. We will explain the arrangements being coordinated and confirm what has been agreed before your cargo moves.",
  },
  {
    slug: "cargo-transportation",
    name: "Cargo Transportation",
    badge: "Road freight",
    href: "/services/cargo-transportation",
    query: "cargo-transportation",
    summary: "Cargo transportation solutions connecting your goods with their intended destination.",
    heroHeading: "Cargo Transportation in Rwanda",
    heroDescription:
      "Cargo transportation solutions that connect your goods with their intended destination — from the border or clearance point onward.",
    pageTitle: "Cargo Transportation in Rwanda",
    pageDescription:
      "Victory Clearing Agency provides cargo transportation solutions in Rwanda, connecting your goods with their intended destination after clearance or arrival at the border.",
    image: "service-transport",
    imageAlt: "Illustrative photograph of a heavy-duty truck carrying a shipping container along a highway through green hills at golden hour.",
    heroImage: "service-transport",
    heroImageAlt: "A heavy-duty truck hauling a blue shipping container along a highway through green hills at sunset.",
    intro: [
      "Once your goods have cleared, they still need to reach the right place. Victory Clearing Agency arranges cargo transportation that connects your shipment with its intended destination, whether it is arriving at a border point or moving onward within Rwanda.",
      "We discuss your cargo, the route and the timing you have in mind, then coordinate the transport arrangements that fit. The vehicle, route and schedule are confirmed with you before transport begins.",
    ],
    support: [
      {
        icon: "truck",
        title: "Container & general cargo transport",
        text: "Transport arrangements for containerised and general cargo, matched to the size and nature of your shipment.",
      },
      {
        icon: "route",
        title: "Route & vehicle coordination",
        text: "We help plan the route and the type of vehicle required for your goods, in line with what has been agreed.",
      },
      {
        icon: "container",
        title: "Loading & handover coordination",
        text: "Coordination around loading, collection and handover points so that responsibilities are clear at each stage.",
      },
      {
        icon: "headset",
        title: "Updates along the way",
        text: "We stay reachable by phone and WhatsApp and keep you updated on the agreed transport arrangements.",
      },
    ],
    share: [
      "Cargo type and quantity",
      "Weight or volume of the shipment",
      "Collection point and final destination",
      "Loading or offloading requirements",
      "The date you would like the cargo to move",
    ],
    audience: [
      "Importers and exporters",
      "Businesses moving goods within Rwanda",
      "Individuals arranging cargo transport",
      "Customers collecting cargo from the border",
    ],
    note: "Transport arrangements depend on the cargo, the route and vehicle availability. We will confirm the agreed arrangements with you before transport begins, and we do not promise delivery times that have not been confirmed.",
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Home page content                                                  */
/* ------------------------------------------------------------------ */

export const TRUST_ITEMS: { icon: IconKey; title: string; text: string }[] = [
  { icon: "clock", title: "24/7 Availability", text: "Reachable every day, Monday to Sunday." },
  { icon: "fileCheck", title: "Customs Clearance", text: "Documentation and process support." },
  { icon: "truck", title: "Cargo Transportation", text: "Movement toward your final destination." },
  { icon: "pin", title: "Kigali & Rusumo Presence", text: "Two locations, one point of contact." },
];

export const WHY_FEATURES: { icon: IconKey; title: string; text: string }[] = [
  {
    icon: "heart",
    title: "Customer-Focused Service",
    text: "We start by listening. Our team takes time to understand your cargo and requirements, and we treat your satisfaction as the measure of our work.",
  },
  {
    icon: "fileCheck",
    title: "Customs Clearance Support",
    text: "From documentation to clearance formalities, we help you organise the steps required to move goods through customs.",
  },
  {
    icon: "route",
    title: "Cargo Movement Coordination",
    text: "We help coordinate the freight, clearance and transport stages so your goods can keep moving toward their agreed destination.",
  },
  {
    icon: "clock",
    title: "24/7 Availability",
    text: "You can reach us by phone or WhatsApp at any hour, Monday to Sunday. Cargo does not always keep office hours — and neither does our availability.",
  },
];

export const PROCESS_STEPS: { number: string; icon: IconKey; title: string; text: string }[] = [
  {
    number: "01",
    icon: "phone",
    title: "Contact Us",
    text: "Tell us about your cargo and logistics requirements — by phone, WhatsApp, email or through the quote form on this website.",
  },
  {
    number: "02",
    icon: "clipboard",
    title: "Review Your Request",
    text: "Our team reviews the information you share and discusses the required service with you.",
  },
  {
    number: "03",
    icon: "route",
    title: "Coordinate Clearance & Transport",
    text: "The agency coordinates the relevant clearance and transportation arrangements for your cargo.",
  },
  {
    number: "04",
    icon: "truck",
    title: "Cargo Delivery",
    text: "Your cargo is transported toward its agreed final destination, with communication along the way.",
  },
];

export const FAQS: { question: string; answer: string }[] = [
  {
    question: "What services does Victory Clearing Agency provide?",
    answer:
      "We provide customs clearance support, freight forwarding coordination and cargo transportation. Our aim is to help you move goods from the port of loading toward the final destination, and we operate from Kigali with a presence at Rusumo Border.",
  },
  {
    question: "Do you offer customs clearance services in Rwanda?",
    answer:
      "Yes. Victory Clearing Agency supports importers, exporters and individuals with customs clearance processes and the documentation required to move goods through customs. Share a few details about your cargo and we will discuss the support you need.",
  },
  {
    question: "Do you provide cargo transportation?",
    answer:
      "Yes. We arrange cargo transportation that connects your goods with their intended destination. The right vehicle and route depend on your cargo, its location and your timing, so we confirm the arrangements with you before transport begins.",
  },
  {
    question: "Where is Victory Clearing Agency located?",
    answer:
      "We have a corporate and customer enquiry location in Kigali, Rwanda, and a border-area presence at Rusumo Border for customs clearance and cargo coordination. Contact us by phone, WhatsApp or email and we will share the meeting or handover arrangements that suit your shipment.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Complete the quote request form on this website and it will prepare a structured message for you to send to us on WhatsApp. You can also call or WhatsApp +250 782 553 159, or email egidembananayo097@gmail.com with details of your cargo.",
  },
  {
    question: "Are you available on weekends?",
    answer:
      "Yes. We are available 24 hours a day, Monday to Sunday, including weekends. You can reach us by phone or WhatsApp at any time and we will respond as soon as possible.",
  },
  {
    question: "What information should I provide about my cargo?",
    answer:
      "It helps to tell us the service you need, what the goods are, their quantity and weight or volume if known, where they are coming from and where they are going, and any timeline you have in mind. If you already hold documents such as an invoice, packing list or transport document, let us know — we will tell you what else may be required.",
  },
];

export const TESTIMONIAL_SLIDES: {
  tag: string;
  title: string;
  text: string;
  author: string;
  role: string;
}[] = [
  {
    tag: "Customs clearance",
    title: "Reliable Customs Clearance",
    text: "Victory Clearing Agency made our customs clearance process smooth and stress-free. Their team was professional, responsive, and kept us informed throughout the entire process. We highly recommend their services to other businesses.",
    author: "Jean Claude Mugisha",
    role: "Import & Export Manager",
  },
  {
    tag: "Cargo transportation",
    title: "Excellent Cargo Transportation",
    text: "We were impressed by the professionalism and dedication of the Victory Clearing Agency team. Our cargo transportation was well coordinated from the port to its final destination. Their communication and customer care were outstanding.",
    author: "Diane Uwase",
    role: "Business Owner",
  },
  {
    tag: "Logistics partnership",
    title: "A Trusted Logistics Partner",
    text: "Victory Clearing Agency has been a dependable partner for our logistics needs. Their team understands the importance of timely delivery, clear communication, and efficient customs procedures. We appreciate their commitment to customer satisfaction.",
    author: "Patrick Niyonzima",
    role: "Supply Chain Coordinator",
  },
];

/* ------------------------------------------------------------------ */
/* Page-level metadata                                                */
/* ------------------------------------------------------------------ */

export const PAGE_META = {
  home: {
    title: "Victory Clearing Agency | Customs Clearance & Freight Forwarding in Rwanda",
    description:
      "Victory Clearing Agency provides customs clearance services in Kigali, freight forwarding and cargo transportation across Rwanda, with a presence at Rusumo Border. Available 24/7.",
    image: "/images/og-image.jpg",
  },
  about: {
    title: "About Victory Clearing Agency | Logistics Partner in Rwanda",
    description:
      "Learn about Victory Clearing Agency — a customs clearance, freight forwarding and cargo transportation partner operating in Kigali and at Rusumo Border, Rwanda.",
    image: "/images/about-operations-1600.webp",
  },
  services: {
    title: "Logistics Services | Customs Clearance, Freight Forwarding & Cargo Transportation",
    description:
      "Explore Victory Clearing Agency's logistics services in Rwanda: customs clearance support, coordinated freight forwarding and cargo transportation from port to final destination.",
    image: "/images/service-freight-1600.webp",
  },
  process: {
    title: "Our Process | From Enquiry to Final Destination",
    description:
      "See how Victory Clearing Agency works with you — from your first enquiry, through review and coordination of clearance and transport, to cargo delivery at the agreed destination.",
    image: "/images/service-transport-1600.webp",
  },
  contact: {
    title: "Contact & Request a Quote | Victory Clearing Agency Rwanda",
    description:
      "Contact Victory Clearing Agency in Kigali or at Rusumo Border. Call or WhatsApp +250 782 553 159, email us, or prepare a quote request from your cargo details. Available 24/7.",
    image: "/images/kigali-dusk-1600.webp",
  },
} as const;
