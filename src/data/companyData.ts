import { CompanyInfo, BusinessSector, CoreValue } from '../types';

// Using the generated photorealistic and brand assets
import chipsImg from '../assets/images/chips_packaging_1787188463012.jpg';
import entertainmentImg from '../assets/images/entertainment_event_1787188472350.jpg';
import agroImg from '../assets/images/agribusiness_farm_1787188481480.jpg';
import laundryImg from '../assets/images/laundry_service_1787188490728.jpg';
import logoImg from '../assets/images/kingshezy_logo_1787188453010.jpg';

export const logoAsset = logoImg;

export const companyData: CompanyInfo = {
  name: "KING SHEZY",
  registeredName: "KING SHEZY GLOBAL NIG LTD",
  tagline: "Quality Snacks, Events, Farm Produce & Laundry.",
  established: 2020,
  location: {
    address: "GR 15 Tafoki Close, Kabala West",
    city: "Kaduna",
    state: "Kaduna State",
    country: "Nigeria",
  },
  contact: {
    phone: "+234 901 131 4124",
    whatsapp: "+2349011314124",
    whatsappFormatted: "+234 901 131 4124",
    email: "shezyentertainment01@gmail.com",
  },
  social: {
    instagram: {
      handle: "@king_shezy_global_ltd",
      url: "https://www.instagram.com/king_shezy_global_ltd",
    },
    tiktok: {
      handle: "@kingshezy_global_ltd",
      url: "https://www.tiktok.com/@kingshezy_global_ltd",
    },
  },
  mission: "To provide quality everyday snacks, memorable events, fresh farm produce, and dependable laundry care at fair, honest prices.",
  vision: "To be a household name across Kaduna and Nigeria, known for reliable service, good food, and honest business relationships.",
  aboutStory: "King Shezy Global started in Kaduna in 2020 with a simple goal: provide dependable everyday services that families, shop owners, and businesses can count on. We run four specialized businesses under one roof — King Shezy Chips, King Shezy Entertainment, King Shezy Agro, and King Shezy Laundry. One call or WhatsApp message connects you directly with our team.",
  brandStatement: "Whether you need tasty snacks for your store, tickets for our next event, farm grains in bulk, or clean clothes delivered to your doorstep, King Shezy has you covered."
};

export const businessSectors: BusinessSector[] = [
  {
    id: "food-beverages",
    name: "King Shezy Chips",
    shortName: "Snacks & Chips",
    tagline: "Crispy Sweet & Salted Plantain Chips",
    description: "Freshly made, crispy plantain and potato chips packaged for quick snacking, retail shops, and wholesale distributors across Nigeria.",
    image: chipsImg,
    accentColor: "from-amber-600 to-amber-700",
    badge: "King Shezy Chips",
    productsAndServices: [
      "Sweet Plantain Chips (Retail & Wholesale)",
      "Salted Plantain Chips (Crispy & Fresh)",
      "Bulk Supply for Supermarkets & Corner Shops",
      "Event & Party Pack Distribution"
    ],
    keyFeatures: [
      "100% Quality Nigerian Plantains",
      "Sealed for Lasting Crunch",
      "Wholesale & Retail Friendly",
      "Fast Delivery to Retailers"
    ],
    whatsappMessage: "Hello King Shezy, I would like to order King Shezy Chips in bulk/retail."
  },
  {
    id: "entertainment",
    name: "King Shezy Entertainment",
    shortName: "Events & Shows",
    tagline: "Memorable Parties, Shows & Stage Production",
    description: "Organizing popular community events, signature All-White parties, talent showcases, sound management, and artist bookings in Kaduna and beyond.",
    image: entertainmentImg,
    accentColor: "from-blue-600 to-indigo-700",
    badge: "Events & Media",
    productsAndServices: [
      "Signature All-White Parties & Concerts",
      "Event Planning, Stage & Sound Setup",
      "Talent Scouting & Youth Showcases",
      "Artist Management & Show Bookings"
    ],
    keyFeatures: [
      "Professional Sound & Lighting",
      "Safe, Well-Organized Crowds",
      "Grassroots Talent Support",
      "Vibrant Brand Activations"
    ],
    whatsappMessage: "Hello King Shezy, I want to inquire about upcoming events and bookings."
  },
  {
    id: "agro-solutions",
    name: "King Shezy Agro",
    shortName: "Farm & Produce",
    tagline: "Grains, Staple Crops, Poultry & Fish Farming",
    description: "Supplying clean maize, grains, and farm produce directly from the farm to markets, plus poultry, fish farming, and practical farm management.",
    image: agroImg,
    accentColor: "from-emerald-600 to-green-700",
    badge: "Agro & Farming",
    productsAndServices: [
      "Maize & Quality Staple Grains Supply",
      "Direct Farm-to-Market Produce Delivery",
      "Poultry Farming (Eggs & Broilers)",
      "Fish Farming & Fingerlings Supply",
      "Practical Farming & Soil Guidance"
    ],
    keyFeatures: [
      "Clean, Well-Graded Grains",
      "Direct Farm Prices",
      "Healthy Poultry & Fish",
      "Reliable Supply in Bulk"
    ],
    whatsappMessage: "Hello King Shezy, I am reaching out to buy farm produce/grains."
  },
  {
    id: "laundry-care",
    name: "King Shezy Laundry",
    shortName: "Laundry & Cleaning",
    tagline: "Fast Wash, Dry Cleaning & Home Pickup",
    description: "Professional garment washing, dry cleaning, and crisp steam pressing with fast turnaround and home/office pickup across Kaduna.",
    image: laundryImg,
    accentColor: "from-cyan-600 to-blue-700",
    badge: "Laundry & Press",
    productsAndServices: [
      "Daily Clothes Wash & Fold",
      "Professional Dry Cleaning",
      "Crisp Steam Pressing & Ironing",
      "Home & Office Pickup & Delivery",
      "Delicate Fabric & Traditional Wear Care"
    ],
    keyFeatures: [
      "Safe, Fabric-Friendly Detergents",
      "Quick 24-48 Hour Turnaround",
      "Convenient Doorstep Pickup",
      "Spotless, Neat Packaging"
    ],
    whatsappMessage: "Hello King Shezy, I want to book a laundry pickup."
  }
];

export const coreValues: CoreValue[] = [
  {
    id: "quality",
    title: "Consistent Quality",
    description: "Every pack of chips is crunchy, every grain is clean, and every washed shirt is spotless.",
    iconName: "Award"
  },
  {
    id: "honesty",
    title: "Honest & Fair Dealing",
    description: "Clear prices, no hidden charges, and honest business relationships with all customers.",
    iconName: "ShieldCheck"
  },
  {
    id: "speed",
    title: "Fast Response & Delivery",
    description: "Quick replies on WhatsApp, reliable order fulfillment, and timely pickups.",
    iconName: "Lightbulb"
  },
  {
    id: "local-care",
    title: "Customer-First Service",
    description: "We treat every customer, whether buying a single pack of chips or truckloads of grain, with care.",
    iconName: "HeartHandshake"
  }
];

export const quickStats = [
  { label: "Founded in Kaduna", value: "2020", helper: "Over 4 years of trust" },
  { label: "Active Businesses", value: "4 Arms", helper: "Snacks, Events, Agro, Laundry" },
  { label: "Customer Rating", value: "100%", helper: "Committed to quality" },
  { label: "Fast Help", value: "Direct", helper: "Instant WhatsApp Chat" }
];

