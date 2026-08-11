import React, { useState, useRef } from 'react';
import { 
  Phone, 
  Search, 
  FileText, 
  Menu, 
  X, 
  ChevronDown, 
  ChevronRight,
  Briefcase, 
  Factory, 
  Stethoscope, 
  UtensilsCrossed, 
  Baby, 
  GraduationCap, 
  Armchair, 
  Coffee, 
  Home, 
  Layers, 
  ShieldAlert, 
  Clock,
  Sparkles,
  MessageCircle,
  ArrowRight,
  Package,
  Wrench,
  Grid,
  Info,
  MapPin,
  Sparkle,
  PhoneCall,
  Bed,
  CheckCircle2,
  Tag,
  ChefHat,
  Sliders,
  LayoutGrid,
  Building2
} from 'lucide-react';
import { PageId, QuoteCartItem } from '../types';
import { BRAND_INFO } from '../data/brandInfo';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, extraData?: any) => void;
  quoteCartItems?: QuoteCartItem[];
  cartCount?: number;
  onOpenQuoteDrawer?: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export interface NavCategoryItem {
  id: string;
  label: string;
  pageId?: PageId;
  categoryFilter?: string;
  badge?: string;
  badgeColor?: string;
  icon?: React.ReactNode;
  desc?: string;
  alignRight?: boolean;
  items?: {
    name: string;
    subcategoryId?: string;
    searchQuery?: string;
    packageTag?: string;
    pageId?: PageId;
    categoryFilter?: string;
    icon?: React.ReactNode;
    tag?: string;
  }[];
}

// All Categories for the Mega Menu
export const ALL_CATEGORIES_LIST: NavCategoryItem[] = [
  {
    id: 'office',
    label: 'OFFICE',
    pageId: 'catalog',
    categoryFilter: 'office',
    icon: <Briefcase className="w-3.5 h-3.5" />,
    desc: 'Ergonomic workstations & executive desk solutions',
    items: [
      { name: 'Ergonomic Chairs', searchQuery: 'Chair', tag: 'Hot' },
      { name: 'Office Tables', searchQuery: 'Table' },
      { name: 'Modular Workstations', searchQuery: 'Workstation' },
      { name: 'Sofa & Lounge', searchQuery: 'Sofa' },
      { name: 'Storage & Pedestals', searchQuery: 'Storage' },
      { name: 'Partitions & Panels', searchQuery: 'Partition' },
      { name: 'Desk Accessories', searchQuery: 'Accessories' }
    ]
  },
  {
    id: 'industrial',
    label: 'INDUSTRIAL',
    pageId: 'catalog',
    categoryFilter: 'industrial',
    icon: <Factory className="w-3.5 h-3.5" />,
    desc: 'Heavy-duty racking & warehouse storage systems',
    items: [
      { name: 'Industrial Rack', searchQuery: 'Rack', tag: 'Best-Seller' },
      { name: 'Storage System', searchQuery: 'Storage' },
      { name: 'Workbench', searchQuery: 'Workbench' },
      { name: 'Steel Lockers', searchQuery: 'Locker' },
      { name: 'Material Handling', searchQuery: 'Trolley' },
      { name: 'Industrial Seating', searchQuery: 'Seating' }
    ]
  },
  {
    id: 'hospital',
    label: 'HOSPITAL',
    pageId: 'catalog',
    categoryFilter: 'hospital',
    icon: <Stethoscope className="w-3.5 h-3.5" />,
    desc: 'Medical grade clinical beds & OT ward furniture',
    items: [
      { name: 'Hospital Bed', searchQuery: 'Bed', tag: 'Medical Grade' },
      { name: 'Patient Furniture', searchQuery: 'Patient' },
      { name: 'Waiting Area Benches', searchQuery: 'Waiting' },
      { name: 'Doctor Consultation Desks', searchQuery: 'Doctor' },
      { name: 'OT & Lab Furniture', searchQuery: 'Lab' },
      { name: 'Nursing Station', searchQuery: 'Station' },
      { name: 'Hospital Storage', searchQuery: 'Cabinet' },
      { name: 'Canteen Furniture', searchQuery: 'Canteen' }
    ]
  },
  {
    id: 'kitchen',
    label: 'MODULAR KITCHEN',
    pageId: 'catalog',
    categoryFilter: 'kitchen',
    icon: <ChefHat className="w-3.5 h-3.5" />,
    desc: 'Waterproof HPL & SS kitchen cabinets with soft-close hardware',
    items: [
      { name: 'Base Cabinet', searchQuery: 'Base Cabinet' },
      { name: 'Wall Cabinet', searchQuery: 'Wall Cabinet' },
      { name: 'Tall Pantry Unit', searchQuery: 'Pantry' },
      { name: 'Countertop', searchQuery: 'Countertop' },
      { name: 'Kitchen Island', searchQuery: 'Island' },
      { name: 'Kitchen Accessories', searchQuery: 'Organizers' }
    ]
  },
  {
    id: 'kids',
    label: "KIDS' ROOM",
    pageId: 'catalog',
    categoryFilter: 'kids',
    icon: <Baby className="w-3.5 h-3.5" />,
    desc: 'Safe, rounded-corner beds, study desks & colorful storage',
    items: [
      { name: "Kids' Bed", searchQuery: 'Bed' },
      { name: "Kids' Study Desks", searchQuery: 'Study' },
      { name: "Kids' Storage Units", searchQuery: 'Storage' },
      { name: "Kids' Play & Activity", searchQuery: 'Play' },
      { name: "Kids' Accessories", searchQuery: 'Accessories' }
    ]
  },
  {
    id: 'institutional',
    label: 'INSTITUTIONAL',
    pageId: 'catalog',
    categoryFilter: 'institutional',
    icon: <GraduationCap className="w-3.5 h-3.5" />,
    desc: 'Durable classroom desks & university lecture hall seating',
    items: [
      { name: 'School Furniture', searchQuery: 'School' },
      { name: 'College Furniture', searchQuery: 'College' },
      { name: 'University Furniture', searchQuery: 'University' },
      { name: 'Training/Coaching Benches', searchQuery: 'Training', tag: 'Bulk Save' }
    ]
  },
  {
    id: 'home-furniture',
    label: 'HOME FURNITURE',
    pageId: 'catalog',
    categoryFilter: 'home-furniture',
    icon: <Home className="w-3.5 h-3.5" />,
    desc: 'Luxury teak & engineered wood living, dining & bedroom sets',
    items: [
      { name: 'Living Room Sofas', searchQuery: 'Sofa' },
      { name: 'Dining Room Sets', searchQuery: 'Dining' },
      { name: 'Bedroom Sets & Beds', searchQuery: 'Bed' },
      { name: 'Study & Home Office', searchQuery: 'Study' },
      { name: 'Prayer & Worship Unit', searchQuery: 'Prayer' },
      { name: 'Balcony & Outdoor', searchQuery: 'Outdoor' },
      { name: 'Guest Room Furniture', searchQuery: 'Guest' },
      { name: 'Home Storage & Wardrobe', searchQuery: 'Wardrobe' }
    ]
  },
  {
    id: 'restaurant',
    label: 'RESTAURANT',
    pageId: 'catalog',
    categoryFilter: 'restaurant',
    icon: <UtensilsCrossed className="w-3.5 h-3.5" />,
    desc: 'Café booths, commercial dining tables & bar seating',
    items: [
      { name: 'Restaurant Table', searchQuery: 'Table' },
      { name: 'Restaurant Chair', searchQuery: 'Chair' },
      { name: 'Restaurant Sofa/Booth', searchQuery: 'Booth', tag: 'Custom' },
      { name: 'Restaurant Storage', searchQuery: 'Cabinet' },
      { name: 'Restaurant Accessories', searchQuery: 'Counter' }
    ]
  },
  {
    id: 'chair',
    label: 'CHAIR',
    pageId: 'catalog',
    categoryFilter: 'chair',
    icon: <Armchair className="w-3.5 h-3.5" />,
    desc: 'High-back mesh, leatherette & ergonomic seating',
    items: [
      { name: 'Office Chair', searchQuery: 'Office', tag: 'Top Seller' },
      { name: 'Home Chair', searchQuery: 'Home' },
      { name: 'Specialty Chair', searchQuery: 'Specialty' }
    ]
  },
  {
    id: 'interior',
    label: 'INTERIOR',
    pageId: 'interior',
    icon: <Wrench className="w-3.5 h-3.5" />,
    desc: 'Full turn-key architectural interior design & execution',
    items: [
      { name: 'Wall Paneling', pageId: 'interior' },
      { name: 'False Ceiling', pageId: 'interior' },
      { name: 'Flooring', pageId: 'interior' },
      { name: 'Partition & Divider', pageId: 'interior' },
      { name: 'Door Solution', pageId: 'interior' },
      { name: 'Window Treatment', pageId: 'interior' },
      { name: 'Custom Built-in Furniture', pageId: 'interior' },
      { name: 'Lighting & Wallpaper', pageId: 'interior' }
    ]
  },
  {
    id: 'accessories',
    label: 'ACCESSORIES',
    pageId: 'catalog',
    categoryFilter: 'accessories',
    icon: <Grid className="w-3.5 h-3.5" />,
    desc: 'Ergonomic monitor arms, hardware & desk organizers',
    items: [
      { name: 'Desk Accessories', searchQuery: 'Desk' },
      { name: 'Furniture Hardware', searchQuery: 'Hardware' },
      { name: 'Comfort & Ergonomic', searchQuery: 'Ergonomic' },
      { name: 'Home Décor & Acoustic', searchQuery: 'Decor' },
      { name: 'Safety & Childproofing', searchQuery: 'Safety' },
      { name: 'Maintenance & Care', searchQuery: 'Care' }
    ]
  },
  {
    id: 'packages',
    label: 'PACKAGES',
    pageId: 'packages',
    badge: 'Save 15%',
    badgeColor: 'bg-[#D04A26] text-white',
    icon: <Package className="w-3.5 h-3.5" />,
    desc: 'Pre-selected 4-tier combo sets with full room warranty',
    items: [
      { name: 'Student Package', pageId: 'packages' },
      { name: 'Newly Married Package', pageId: 'packages', tag: 'Popular' },
      { name: 'Startup/Office Package', pageId: 'packages', tag: 'Save 15%' },
      { name: 'Bachelor Package', pageId: 'packages' },
      { name: 'Family Apartment Package', pageId: 'packages' },
      { name: 'Doctor\'s Chamber Package', pageId: 'packages' },
      { name: 'Restaurant/Café Package', pageId: 'packages' },
      { name: 'Hostel/Mess Package', pageId: 'packages' },
      { name: 'Coaching Center Package', pageId: 'packages' },
      { name: 'Hospital/Clinic Package', pageId: 'packages' },
      { name: 'Elderly/Senior Package', pageId: 'packages' }
    ]
  }
];

// High-level main header navigation bar categories (fits perfectly on standard screen widths)
export const PRIMARY_NAV_BAR: NavCategoryItem[] = [
  {
    id: 'home',
    label: 'HOME',
    pageId: 'home',
    icon: <Home className="w-3.5 h-3.5" />
  },
  ALL_CATEGORIES_LIST.find(c => c.id === 'office')!,
  ALL_CATEGORIES_LIST.find(c => c.id === 'industrial')!,
  ALL_CATEGORIES_LIST.find(c => c.id === 'hospital')!,
  ALL_CATEGORIES_LIST.find(c => c.id === 'kitchen')!,
  ALL_CATEGORIES_LIST.find(c => c.id === 'home-furniture')!,
  ALL_CATEGORIES_LIST.find(c => c.id === 'packages')!,
  {
    ...ALL_CATEGORIES_LIST.find(c => c.id === 'interior')!,
    alignRight: true
  },
  {
    id: 'more',
    label: 'MORE',
    icon: <Layers className="w-3.5 h-3.5" />,
    alignRight: true,
    items: [
      { name: "Kids' Room Furniture", pageId: 'catalog', categoryFilter: 'kids', searchQuery: 'Kids' },
      { name: "Institutional & School Setups", pageId: 'catalog', categoryFilter: 'institutional', searchQuery: 'School' },
      { name: "Restaurant & Café Furniture", pageId: 'catalog', categoryFilter: 'restaurant', searchQuery: 'Restaurant' },
      { name: "Ergonomic Chairs Collection", pageId: 'catalog', categoryFilter: 'chair', searchQuery: 'Chair' },
      { name: "Furniture Accessories & Decor", pageId: 'catalog', categoryFilter: 'accessories', searchQuery: 'Accessories' },
      { name: "Smart AI Problem Finder", pageId: 'problem-solver' },
      { name: "Our Showrooms & Outlets", pageId: 'showrooms' },
      { name: "About Akand Furniture Factory", pageId: 'about' }
    ]
  }
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  quoteCartItems = [],
  cartCount,
  onOpenQuoteDrawer,
  searchQuery,
  setSearchQuery
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdownId, setActiveDropdownId] = useState<string | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const totalQuoteItemsCount = cartCount ?? (quoteCartItems || []).reduce((acc, item) => acc + (item?.quantity || 0), 0);
  const totalQuoteValue = (quoteCartItems || []).reduce((sum, item) => sum + ((item?.unitPriceBDT || 0) * (item?.quantity || 1)), 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('catalog', { search: searchQuery });
    }
  };

  const handleMouseEnter = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdownId(id);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdownId(null);
    }, 180);
  };

  const handleItemClick = (cat: NavCategoryItem, subItem?: { name: string; pageId?: PageId; searchQuery?: string; categoryFilter?: string }) => {
    setActiveDropdownId(null);
    setMobileMenuOpen(false);

    if (subItem) {
      const targetPage = subItem.pageId || cat.pageId || 'catalog';
      onNavigate(targetPage, {
        categoryFilter: subItem.categoryFilter || cat.categoryFilter || 'all',
        search: subItem.searchQuery || subItem.name
      });
      return;
    }

    if (cat.pageId) {
      onNavigate(cat.pageId, { categoryFilter: cat.categoryFilter || 'all' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E0D8] shadow-xs font-sans">
      
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#181614] text-white text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#2A2623]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          
          <div className="flex items-center space-x-3 text-gray-300">
            <span className="inline-flex items-center bg-[#D04A26]/20 border border-[#D04A26]/40 text-amber-300 px-2.5 py-0.5 rounded-full font-bold">
              <Sparkles className="w-3 h-3 mr-1.5 text-amber-400" />
              Direct Factory Outlet • Dhaka & Chittagong Free Assembly
            </span>
            <span className="hidden md:inline text-gray-600">|</span>
            <span className="hidden lg:inline-flex items-center text-gray-300 font-medium">
              <Clock className="w-3 h-3 mr-1.5 text-[#D04A26]" />
              Showrooms Open Sat – Thu: 10:00 AM – 8:30 PM
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a 
              href={`tel:${BRAND_INFO.hotline}`} 
              className="text-amber-300 hover:text-white font-extrabold transition-colors flex items-center space-x-1"
            >
              <Phone className="w-3 h-3 text-[#D04A26]" />
              <span>Hotline: {BRAND_INFO.hotline}</span>
            </a>

            <a
              href="https://wa.me/8801711998877"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
            >
              <MessageCircle className="w-3 h-3 mr-1 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button 
              onClick={() => onNavigate('showrooms')} 
              className="hover:text-amber-300 text-gray-300 underline underline-offset-2 transition-colors hidden md:inline cursor-pointer text-[11px] font-medium"
            >
              Showrooms
            </button>
          </div>

        </div>
      </div>

      {/* 2. Main Brand Header Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Brand Logo */}
          <div 
            className="flex items-center cursor-pointer select-none group shrink-0" 
            onClick={() => onNavigate('home')}
          >
            <div className="relative w-11 h-11 bg-gradient-to-br from-[#2D2926] to-[#181614] border border-[#3D3834] rounded-2xl flex items-center justify-center mr-3 shadow-2xs group-hover:border-[#D04A26] transition-all duration-300 group-hover:scale-105">
              <div className="absolute inset-0 bg-[#D04A26]/10 rounded-2xl blur-xs group-hover:bg-[#D04A26]/20 transition-all"></div>
              <svg viewBox="0 0 100 100" className="w-7 h-7 text-[#D04A26] relative z-10" fill="currentColor">
                <path d="M 25,25 C 15,25 15,40 25,45 C 35,50 15,75 25,80 C 40,80 45,60 40,40 C 35,25 25,25 25,25 Z M 55,25 C 75,25 80,35 70,45 C 60,55 80,55 75,70 C 70,80 50,75 55,55 C 60,35 55,25 55,25 Z" />
              </svg>
            </div>

            <div>
              <div className="flex items-baseline">
                <span className="text-2xl font-black tracking-tight text-[#D04A26] font-serif group-hover:text-[#B03A1A] transition-colors">
                  AKAND
                </span>
                <span className="text-2xl font-light tracking-tight text-[#2D2926] ml-1 font-sans">
                  Furniture
                </span>
              </div>
              <p className="text-[9px] uppercase tracking-widest text-gray-500 font-extrabold -mt-1 flex items-center gap-1">
                <span>DURABILITY</span>
                <span className="text-[#D04A26]">•</span>
                <span>SMART DESIGN</span>
                <span className="text-[#D04A26]">•</span>
                <span>INNOVATION</span>
              </p>
            </div>
          </div>

          {/* Search Bar Input */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-lg mx-2 lg:mx-6">
            <div className="relative w-full flex items-center bg-[#F8F6F2] border border-[#E0DACF] rounded-2xl focus-within:border-[#D04A26] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#D04A26]/20 transition-all p-1 shadow-2xs">
              <div className="pl-3.5 text-gray-400">
                <Search className="w-4 h-4" />
              </div>

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ergonomic chairs, hospital beds, WPC panels, modular kitchen..."
                className="w-full bg-transparent text-gray-900 text-xs sm:text-sm px-3 py-1.5 focus:outline-hidden font-medium placeholder:text-gray-400"
              />

              <button
                type="submit"
                className="bg-[#2D2926] hover:bg-[#D04A26] text-white text-xs px-4 py-2 rounded-xl font-bold transition-all shrink-0 cursor-pointer shadow-2xs"
              >
                Search
              </button>
            </div>
          </form>

          {/* Action CTAs */}
          <div className="flex items-center space-x-2 shrink-0">
            
            <button
              onClick={() => onNavigate('problem-solver')}
              className="hidden lg:inline-flex items-center text-xs font-extrabold bg-[#F4EFEA] hover:bg-[#EAE2D8] text-[#2D2926] border border-[#E2D8CC] px-3.5 py-2.5 rounded-xl transition-all cursor-pointer shadow-2xs group"
            >
              <ShieldAlert className="w-4 h-4 text-[#D04A26] mr-1.5 group-hover:scale-110 transition-transform" />
              <span>Problem Finder</span>
            </button>

            {/* Request Quote Button */}
            <button
              onClick={onOpenQuoteDrawer || (() => onNavigate('quote-cart'))}
              className="relative inline-flex items-center bg-gradient-to-r from-[#D04A26] to-[#B03A1A] hover:from-[#B83E1E] hover:to-[#962E15] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer group"
            >
              <FileText className="w-4 h-4 mr-2 group-hover:rotate-6 transition-transform" />
              <div className="flex flex-col text-left">
                <span className="leading-none text-xs sm:text-sm font-extrabold">Request Quote</span>
                {totalQuoteValue > 0 && (
                  <span className="text-[10px] text-amber-200 font-black leading-tight mt-0.5">
                    ৳ {totalQuoteValue.toLocaleString()}
                  </span>
                )}
              </div>

              {totalQuoteItemsCount > 0 && (
                <span className="ml-2.5 bg-white text-[#D04A26] font-black text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-xs animate-pulse">
                  {totalQuoteItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Drawer Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-gray-700 hover:text-gray-900 rounded-xl xl:hidden border border-[#E0DACF] bg-[#F8F6F2]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#D04A26]" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* 3. Primary Single-Line Structured Navigation Bar (Desktop) */}
      <nav className="hidden xl:block bg-[#1C1A18] text-white shadow-md border-t border-[#2D2926] relative z-40">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          
          {/* Left: ALL DEPARTMENTS Mega-Menu Toggle Button */}
          <div 
            className="relative shrink-0 border-r border-[#2D2926] pr-2"
            onMouseEnter={() => handleMouseEnter('all-departments')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              onClick={() => onNavigate('catalog')}
              className={`flex items-center space-x-2 px-3 py-3 text-[11px] font-black tracking-wider uppercase transition-all cursor-pointer rounded-t-lg ${
                activeDropdownId === 'all-departments'
                  ? 'bg-[#D04A26] text-white'
                  : 'text-amber-300 hover:text-white hover:bg-[#2A2623]'
              }`}
            >
              <LayoutGrid className="w-4 h-4 text-[#D04A26] group-hover:text-amber-300" />
              <span>ALL DEPARTMENTS</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdownId === 'all-departments' ? 'rotate-180' : ''}`} />
            </button>

            {/* Comprehensive All-Departments Grid Mega Menu */}
            {activeDropdownId === 'all-departments' && (
              <div 
                className="absolute top-full left-0 w-[840px] bg-white text-gray-900 border-t-2 border-[#D04A26] shadow-2xl rounded-b-2xl p-5 z-50 animate-in fade-in slide-in-from-top-1 duration-150 grid grid-cols-3 gap-6"
                onMouseEnter={() => handleMouseEnter('all-departments')}
                onMouseLeave={handleMouseLeave}
              >
                {ALL_CATEGORIES_LIST.map((cat) => (
                  <div key={cat.id} className="space-y-1.5">
                    <button
                      onClick={() => handleItemClick(cat)}
                      className="flex items-center text-xs font-black uppercase text-[#D04A26] hover:underline group cursor-pointer"
                    >
                      <span className="mr-1.5 text-gray-500 group-hover:text-[#D04A26]">{cat.icon}</span>
                      <span>{cat.label}</span>
                      <ChevronRight className="w-3 h-3 ml-1 text-gray-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                    <div className="space-y-0.5 pl-5 border-l border-gray-100">
                      {cat.items?.slice(0, 4).map((sub, sIdx) => (
                        <button
                          key={sIdx}
                          onClick={() => handleItemClick(cat, sub)}
                          className="block w-full text-left text-[11px] font-medium text-gray-600 hover:text-[#D04A26] transition-colors truncate cursor-pointer py-0.5"
                        >
                          {sub.name}
                        </button>
                      ))}
                      {cat.items && cat.items.length > 4 && (
                        <button
                          onClick={() => handleItemClick(cat)}
                          className="text-[10px] font-bold text-gray-400 hover:text-[#D04A26] block pt-1 cursor-pointer"
                        >
                          + {cat.items.length - 4} more items
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Center: Top-Level Clean Navigation Items */}
          <div className="flex items-center space-x-1 py-0.5 flex-1 justify-center">
            {PRIMARY_NAV_BAR.map((cat) => {
              const hasDropdown = cat.items && cat.items.length > 0;
              const isOpen = activeDropdownId === cat.id;

              return (
                <div 
                  key={cat.id} 
                  className="relative shrink-0"
                  onMouseEnter={() => handleMouseEnter(cat.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    onClick={() => handleItemClick(cat)}
                    className={`flex items-center px-3 py-3 text-[11px] font-extrabold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer rounded-t-lg ${
                      isOpen 
                        ? 'bg-[#D04A26] text-white font-black' 
                        : 'text-gray-200 hover:text-white hover:bg-[#2A2623]'
                    }`}
                  >
                    <span className="mr-1.5 opacity-70">{cat.icon}</span>
                    <span>{cat.label}</span>
                    {hasDropdown && (
                      <ChevronDown className={`w-3 h-3 ml-1 transition-transform ${isOpen ? 'rotate-180 text-white' : 'text-gray-400'}`} />
                    )}
                    {cat.badge && (
                      <span className={`ml-1.5 text-[8px] font-black px-1.5 py-0.2 rounded-full uppercase ${cat.badgeColor || 'bg-amber-400 text-black'}`}>
                        {cat.badge}
                      </span>
                    )}
                  </button>

                  {/* Dropdown Menu Card */}
                  {hasDropdown && isOpen && (
                    <div 
                      className={`absolute top-full w-[320px] bg-white text-gray-900 border-t-2 border-[#D04A26] shadow-2xl rounded-b-2xl py-3 px-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150 ${
                        cat.alignRight ? 'right-0 left-auto' : 'left-0'
                      }`}
                      onMouseEnter={() => handleMouseEnter(cat.id)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {/* Header Description */}
                      <div className="px-3 pb-2 border-b border-gray-100 mb-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase tracking-wider text-[#D04A26]">
                            {cat.label} DEPARTMENT
                          </span>
                          {cat.items && (
                            <span className="text-[9px] text-gray-400 font-bold bg-[#F4EFEA] px-2 py-0.5 rounded-full">
                              {cat.items.length} Subcategories
                            </span>
                          )}
                        </div>
                        {cat.desc && (
                          <p className="text-[11px] text-gray-500 mt-1 leading-snug font-medium">
                            {cat.desc}
                          </p>
                        )}
                      </div>

                      {/* Subcategory Links */}
                      <div className="max-h-[320px] overflow-y-auto space-y-0.5 px-1">
                        {cat.items?.map((sub, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleItemClick(cat, sub)}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F8F6F2] text-xs font-bold text-gray-800 hover:text-[#D04A26] transition-all flex items-center justify-between group/sub cursor-pointer border border-transparent hover:border-[#E5E0D8]"
                          >
                            <span className="truncate pr-2">{sub.name}</span>
                            <div className="flex items-center space-x-1.5 shrink-0">
                              {sub.tag && (
                                <span className="text-[8px] font-extrabold bg-[#D04A26]/10 text-[#D04A26] px-1.5 py-0.5 rounded-md">
                                  {sub.tag}
                                </span>
                              )}
                              <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover/sub:opacity-100 transition-opacity text-[#D04A26]" />
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* Bottom Direct Link */}
                      {cat.pageId && (
                        <div className="pt-2 mt-2 border-t border-gray-100 px-2">
                          <button
                            onClick={() => handleItemClick(cat)}
                            className="w-full py-2 bg-[#F4EFEA] hover:bg-[#D04A26] text-[#2D2926] hover:text-white text-xs font-extrabold rounded-xl transition-all flex items-center justify-center space-x-1 cursor-pointer"
                          >
                            <span>Explore All {cat.label}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}

                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </nav>

      {/* 4. Mobile Drawer Accordion */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-[#E5E0D8] px-4 pt-4 pb-8 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto">
          
          {/* Mobile Search Form */}
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-[#F8F6F2] text-xs rounded-xl pl-9 pr-16 py-2.5 border border-[#E0DACF]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <button
              type="submit"
              className="absolute right-1 top-1 bottom-1 bg-[#D04A26] text-white text-xs px-3 rounded-lg font-bold"
            >
              Search
            </button>
          </form>

          {/* Mobile Categories Accordion */}
          <div className="space-y-1">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 px-1 mb-2">
              Browse Departments
            </p>

            {ALL_CATEGORIES_LIST.map((cat) => {
              const hasDropdown = cat.items && cat.items.length > 0;
              const isExpanded = mobileExpandedCat === cat.id;

              return (
                <div key={cat.id} className="border-b border-gray-100 last:border-0">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleItemClick(cat)}
                      className="text-xs font-bold text-gray-900 py-2.5 px-2 hover:text-[#D04A26] flex items-center space-x-2"
                    >
                      <span>{cat.label}</span>
                      {cat.badge && (
                        <span className="text-[9px] bg-[#D04A26] text-white px-1.5 py-0.2 rounded-full font-black">
                          {cat.badge}
                        </span>
                      )}
                    </button>

                    {hasDropdown && (
                      <button
                        onClick={() => setMobileExpandedCat(isExpanded ? null : cat.id)}
                        className="p-2 text-gray-500 hover:text-[#D04A26]"
                      >
                        <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                      </button>
                    )}
                  </div>

                  {/* Sub-items list */}
                  {hasDropdown && isExpanded && (
                    <div className="pl-4 pr-2 pb-2 pt-1 space-y-1 bg-[#F8F6F2] rounded-xl my-1">
                      {cat.items?.map((sub, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleItemClick(cat, sub)}
                          className="w-full text-left py-1.5 text-xs text-gray-700 hover:text-[#D04A26] font-medium border-b border-gray-100 last:border-0 flex items-center justify-between"
                        >
                          <span>{sub.name}</span>
                          <ChevronRight className="w-3 h-3 text-gray-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      )}

    </header>
  );
};
