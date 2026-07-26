export interface ServiceItem {
  id: string;
  title: string;
  category: 'wrap' | 'ppf' | 'styling' | 'commercial';
  tagline: string;
  description: string;
  features: string[];
  warrantyYears: number;
  duration: string;
  priceStarting: string;
  image: string;
  popular?: boolean;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  subtitle: string;
  vehicle: string;
  beforeImage: string;
  afterImage: string;
  beforeTag: string;
  afterTag: string;
  details: string;
}

export interface GalleryProject {
  id: string;
  title: string;
  category: 'supercars' | 'sports' | 'suv' | 'commercial';
  vehicle: string;
  serviceType: string;
  finish: string;
  image: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  vehicle: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
  service: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface ConfiguratorState {
  vehicleType: 'supercar' | 'coupe' | 'sedan' | 'suv' | 'van';
  wrapType: 'full_wrap' | 'ppf_front' | 'ppf_full' | 'satin_color' | 'dechrome' | 'commercial';
  colorFinish: 'matte_black' | 'satin_nardo' | 'electric_lime' | 'liquid_silver' | 'midnight_purple' | 'carbon';
  tinting: 'none' | 'light_35' | 'dark_20' | 'limo_5';
  addCeramicCoating: boolean;
  addCalipers: boolean;
}
