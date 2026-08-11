export type PageId = 
  | 'home'
  | 'catalog'
  | 'product-detail'
  | 'packages'
  | 'package-detail'
  | 'problem-solver'
  | 'interior'
  | 'about'
  | 'showrooms'
  | 'quote-cart';

export interface Category {
  id: string;
  name: string;
  shortDesc: string;
  iconName: string; // lucide icon identifier
  image: string;
  problemSolved: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  itemCount: number;
  featuredProductIds?: string[];
}

export interface Product {
  id: string;
  categoryId: string;
  subcategoryId: string;
  name: string;
  tagline?: string;
  description: string;
  priceBDT: number;
  dimensions?: string;
  material: string;
  features: string[];
  problemSolved: string;
  sectorTarget: string; // e.g., 'Offices', 'Healthcare', 'Homes', 'Factories'
  images: string[];
  isPopular?: boolean;
  isNew?: boolean;
  inStock: boolean;
  warrantyYears: number;
  rating: number;
  reviewCount: number;
}

export interface ComboPackageItem {
  name: string;
  quantity: number;
  specNote?: string;
}

export interface ComboPackageTier {
  tierName: string;
  priceBDT: number;
  popularChoice?: boolean;
  items: ComboPackageItem[];
  keyBenefits: string[];
}

export interface ComboPackage {
  id: string;
  title: string;
  categoryTag: string; // e.g., 'Student', 'Newly Married', 'Startup', 'Senior Citizen'
  targetAudience: string;
  iconName: string;
  description: string;
  problemSolved: string;
  image: string;
  tiers: ComboPackageTier[];
}

export interface InteriorSolutionItem {
  id: string;
  title: string;
  type: 'Wall Paneling' | 'False Ceiling' | 'Flooring' | 'Partitions' | 'Doors' | 'Lighting';
  description: string;
  materials: string[];
  pricePerSqFtBDT: number;
  image: string;
  benefits: string[];
}

export const BD_DISTRICTS = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barisal',
  'Rangpur',
  'Mymensingh',
  'Comilla',
  'Narayanganj',
  'Gazipur',
  'Bogra'
];

export interface QuoteCartItem {
  id: string; // unique item instance id
  type: 'product' | 'package' | 'interior';
  productId?: string;
  packageId?: string;
  selectedTierName?: string;
  title: string;
  unitPriceBDT: number;
  quantity: number;
  selectedFinish?: string;
  subInfo?: string;
  customNotes?: string;
  image: string;
}

export interface Showroom {
  id: string;
  city: string;
  area: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  managerName: string;
  isMainBranch?: boolean;
  mapCoordinates: { lat: number; lng: number };
}
