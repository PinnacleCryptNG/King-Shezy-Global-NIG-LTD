export interface BusinessSector {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  accentColor: string;
  badge: string;
  productsAndServices: string[];
  keyFeatures: string[];
  whatsappMessage: string;
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface CompanyInfo {
  name: string;
  registeredName: string;
  tagline: string;
  established: number;
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    coordinates?: { lat: number; lng: number };
  };
  contact: {
    phone: string;
    whatsapp: string;
    whatsappFormatted: string;
    email: string;
  };
  social: {
    instagram: {
      handle: string;
      url: string;
    };
    tiktok: {
      handle: string;
      url: string;
    };
  };
  mission: string;
  vision: string;
  aboutStory: string;
  brandStatement: string;
}
