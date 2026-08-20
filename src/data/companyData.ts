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
  tagline: "Building Businesses. Delivering Everyday Value.",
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
  mission: "To deliver superior everyday products and specialized services across key sectors by leveraging efficiency, local market intelligence, and uncompromised quality standards.",
  vision: "To grow into a household brand and leading multi-industry enterprise across Nigeria, recognized for building resilient businesses that generate local opportunities and solve everyday consumer challenges.",
  aboutStory: "King Shezy Global Limited is an emerging multi-sector Nigerian enterprise operating across fast-moving consumer goods (FMCG), creative entertainment, agribusiness, and commercial services. It functions as an umbrella corporate entity designed to build, scale, and manage specialized commercial arms under a single unified standard of operational excellence. The brand exists to transform everyday local needs—from snack consumption and garment care to event experiences and agricultural supply chains—into structured, dependable, and high-quality commercial services.",
  brandStatement: "From everyday consumer products to agricultural solutions, entertainment, and professional garment care, King Shezy Global is building dependable businesses designed around real needs."
};

export const businessSectors: BusinessSector[] = [
  {
    id: "food-beverages",
    name: "KING SHEZY FOOD & BEVERAGES",
    shortName: "Food & Beverages",
    tagline: "Premium Packaged Snacks & FMCG Distribution",
    description: "High-quality, freshly packaged snacks produced for retail distribution and daily consumer enjoyment with rich flavor and consistent standard.",
    image: chipsImg,
    accentColor: "from-amber-600 to-amber-700",
    badge: "King Shezy Chips",
    productsAndServices: [
      "King Shezy Chips — Sweet Plantain Chips",
      "King Shezy Chips — Salted Plantain Chips",
      "Retail Supply & Supermarket Distribution",
      "Bulk Wholesale Supply & Merchant Logistics"
    ],
    keyFeatures: [
      "100% Selected Nigerian Plantains",
      "Hygienic Moisture-Locked Packaging",
      "Consistent Crunch & Rich Taste",
      "Rapid Fulfillment for Retail Channels"
    ],
    whatsappMessage: "Hello King Shezy Global, I am inquiring about King Shezy Chips and wholesale/retail snack supply."
  },
  {
    id: "entertainment",
    name: "KING SHEZY ENTERTAINMENT",
    shortName: "Entertainment",
    tagline: "Vibrant Media, Events & Talent Development",
    description: "A dynamic media and entertainment hub focused on organizing landmark local events, showcasing upcoming talent, and delivering high-energy community experiences.",
    image: entertainmentImg,
    accentColor: "from-blue-600 to-indigo-700",
    badge: "Events & Media",
    productsAndServices: [
      "Event Hosting & Production Management",
      "Signature All White Parties",
      "Talent Hunts & Grassroots Showcases",
      "Artist & Talent Scouting & Management",
      "Media Promotion & Brand Sponsorship Activation",
      "Event Promotion & Publicity Campaigns"
    ],
    keyFeatures: [
      "Seamless Stage & Sound Production",
      "Premier Crowd & Hospitality Management",
      "Dedicated Artist Development Pipeline",
      "Multi-Platform Social & Media Reach"
    ],
    whatsappMessage: "Hello King Shezy Global, I would like to make an inquiry regarding King Shezy Entertainment events and talent management."
  },
  {
    id: "agro-solutions",
    name: "KING SHEZY AGRO SOLUTIONS",
    shortName: "Agro Solutions",
    tagline: "Sustainable Farming, Staple Crops & Livestock",
    description: "Practical agricultural solutions designed to support sustainable farming standards, improve crop yields, and supply clean produce across regional markets.",
    image: agroImg,
    accentColor: "from-emerald-600 to-green-700",
    badge: "Agribusiness & GAP",
    productsAndServices: [
      "Farm Produce Sourcing & Distribution",
      "Maize & High-Yield Staple Crops Supply",
      "Good Agronomy Practices (GAP) Consultancy",
      "Farm Plot Management & Land Preparation",
      "Agro-Input & Soil Health Guidance",
      "Crop Monitoring & Harvest Management",
      "Poultry Farming & Egg/Meat Production",
      "Commercial Fish Farming & Fingerlings Supply"
    ],
    keyFeatures: [
      "Direct Farm-to-Market Supply Chain",
      "Scientific Agronomic Guidance",
      "Clean, High-Quality Grains & Staples",
      "Sustainable Yield Maximization"
    ],
    whatsappMessage: "Hello King Shezy Global, I am reaching out regarding King Shezy Agro Solutions produce supply and agronomy consulting."
  },
  {
    id: "laundry-care",
    name: "KING SHEZY LAUNDRY & CARE",
    shortName: "Laundry & Care",
    tagline: "Professional Garment Care & Doorstep Delivery",
    description: "Reliable, fast-turnaround laundry and garment care tailored for busy executives, professionals, and households who demand spotless results.",
    image: laundryImg,
    accentColor: "from-cyan-600 to-blue-700",
    badge: "Garment Care",
    productsAndServices: [
      "Standard Washing & Deep Cleansing",
      "Specialized Dry Cleaning Services",
      "Crisp Steam Pressing & Ironing",
      "Scheduled Pickup & Doorstep Delivery",
      "Special Garment Treatment & Stain Removal",
      "Delicate Fabric & Traditional Wear Care"
    ],
    keyFeatures: [
      "Gentle Eco-Friendly Fabric Detergents",
      "Speedy 24-48 Hour Turnaround Options",
      "Convenient Scheduled Home/Office Pickup",
      "Strict Garment Inspection & Finish"
    ],
    whatsappMessage: "Hello King Shezy Global, I want to book King Shezy Laundry & Care pickup/garment services."
  }
];

export const coreValues: CoreValue[] = [
  {
    id: "excellence",
    title: "Excellence",
    description: "Consistency in output, whether in product packaging, event execution, or agricultural practices.",
    iconName: "Award"
  },
  {
    id: "integrity",
    title: "Integrity",
    description: "Transparent dealing across business partnerships, retail distribution, and client services.",
    iconName: "ShieldCheck"
  },
  {
    id: "innovation",
    title: "Innovation",
    description: "Adapting lean, modern execution models to maximize efficiency across our operational arms.",
    iconName: "Lightbulb"
  },
  {
    id: "customer-centricity",
    title: "Customer Centricity",
    description: "Prioritizing speed, affordability, and reliability for every consumer and partner interaction.",
    iconName: "HeartHandshake"
  }
];

export const quickStats = [
  { label: "Established", value: "2020", helper: "Kaduna, Nigeria" },
  { label: "Core Sectors", value: "4 Arms", helper: "Diversified Ecosystem" },
  { label: "Standard", value: "100%", helper: "Quality Execution" },
  { label: "Direct Support", value: "24/7", helper: "WhatsApp Response" }
];
