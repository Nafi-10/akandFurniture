import React, { useState } from 'react';
import { 
  ArrowRight, 
  ShieldCheck, 
  Check, 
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
  PackageCheck,
  Sparkles,
  PhoneCall,
  MapPin,
  ChevronRight,
  CheckCircle2,
  Sliders,
  ShieldAlert
} from 'lucide-react';
import { PageId, Product, ComboPackage } from '../types';
import { CATEGORIES, PRODUCTS } from '../data/categoriesData';
import { COMBO_PACKAGES } from '../data/packagesData';
import { ProductCard } from '../components/ProductCard';
import { PackageCard } from '../components/PackageCard';

interface HomePageProps {
  onNavigate: (page: PageId, extraData?: any) => void;
  onSelectProduct: (product: Product) => void;
  onAddQuoteProduct: (product: Product) => void;
  onSelectPackage: (pkg: ComboPackage, tierName: string) => void;
  onAddQuotePackage: (pkg: ComboPackage, tierName: string) => void;
  quoteProductIds?: string[];
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectProduct,
  onAddQuoteProduct,
  onSelectPackage,
  onAddQuotePackage,
  quoteProductIds = []
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'offices' | 'homes' | 'factories' | 'healthcare'>('all');

  const popularProducts = PRODUCTS.filter(p => p.isPopular).slice(0, 4);
  const featuredPackages = COMBO_PACKAGES.slice(0, 3);

  const quickProblemScenarios = [
    {
      role: 'Startup Founder',
      problem: 'Setting up a new 6-person office on a tight budget in Dhaka',
      action: 'Startup Package',
      page: 'packages' as PageId
    },
    {
      role: 'Elderly Parent Family',
      problem: 'Difficulty during Namaz prayer & sitting down on low beds',
      action: 'Senior Namaz Chair & Bed',
      page: 'problem-solver' as PageId
    },
    {
      role: 'Newly Married Couple',
      problem: 'Need complete master bedroom & dining setup in one go',
      action: 'Couple Combo Package',
      page: 'packages' as PageId
    },
    {
      role: 'Garments / Factory Owner',
      problem: 'Disorganized floor storage & unsafe heavy racks',
      action: 'Industrial Storage Racks',
      page: 'catalog' as PageId,
      catId: 'industrial'
    }
  ];

  return (
    <div className="space-y-16 pb-12">
      
      {/* HERO SECTION */}
      <section className="relative bg-[#1A1817] text-white overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="/src/assets/images/akand_hero_banner_1786409179521.jpg"
            alt="Akand Furniture Showroom"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1817] via-[#1A1817]/90 to-transparent z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl space-y-6">
            
            <div className="inline-flex items-center space-x-2 bg-[#D04A26]/20 border border-[#D04A26] px-3.5 py-1.5 rounded-full text-xs font-bold text-[#E56A48] backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-[#D04A26]" />
              <span>Solving Real-Life Sector Problems in Bangladesh</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-serif text-white tracking-tight leading-tight">
              Furniture Built to Solve Real Problems, Not Just Fill Spaces.
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
              From ergonomic 10-hour office chairs and heavy-duty factory storage racks to custom Namaz prayer chairs for seniors and turn-key home packages. Experience durability, smart design, and innovation.
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('problem-solver')}
                className="inline-flex items-center bg-[#D04A26] hover:bg-[#B03A1A] text-white text-sm font-bold px-6 py-3.5 rounded-xl transition-all shadow-lg hover:shadow-xl cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 mr-2" />
                <span>Find Solution By Problem</span>
              </button>

              <button
                onClick={() => onNavigate('packages')}
                className="inline-flex items-center bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md text-sm font-bold px-6 py-3.5 rounded-xl transition-all cursor-pointer"
              >
                <PackageCheck className="w-4 h-4 mr-2" />
                <span>Explore Combo Packages</span>
              </button>
            </div>

            {/* Quick Stats Trust Bar */}
            <div className="pt-8 border-t border-gray-800 grid grid-cols-3 gap-4 text-left">
              <div>
                <p className="text-xl sm:text-2xl font-black text-[#D04A26]">12+</p>
                <p className="text-xs text-gray-400">Sector Categories</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-[#D04A26]">5,000+</p>
                <p className="text-xs text-gray-400">Offices & Homes Furnished</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-black text-[#D04A26]">10 Year</p>
                <p className="text-xs text-gray-400">Frame Warranty</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* QUICK PROBLEM SOLVER BAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="bg-white rounded-2xl border border-[#E5E0D8] p-6 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-gray-100 gap-2 mb-4">
            <div>
              <span className="text-xs font-bold text-[#D04A26] uppercase tracking-wider block">
                Instant Solution Assistant
              </span>
              <h2 className="text-lg font-bold text-gray-900">What Problem Are You Trying to Solve Today?</h2>
            </div>
            <button
              onClick={() => onNavigate('problem-solver')}
              className="text-xs font-bold text-[#D04A26] hover:underline inline-flex items-center"
            >
              <span>View All Persona Matchers</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickProblemScenarios.map((item, idx) => (
              <div
                key={idx}
                onClick={() => {
                  if (item.catId) {
                    onNavigate('catalog', { categoryId: item.catId });
                  } else {
                    onNavigate(item.page);
                  }
                }}
                className="p-3.5 bg-[#F9F8F6] hover:bg-[#F4EFEA] border border-[#E5E0D8] rounded-xl transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-extrabold bg-[#D04A26]/10 text-[#D04A26] px-2 py-0.5 rounded-xs uppercase tracking-wider mb-2 inline-block">
                    {item.role}
                  </span>
                  <p className="text-xs font-semibold text-gray-900 group-hover:text-[#D04A26] transition-colors leading-snug">
                    "{item.problem}"
                  </p>
                </div>
                <div className="mt-3 text-xs font-bold text-gray-700 flex items-center justify-between pt-2 border-t border-gray-200">
                  <span>{item.action}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D04A26] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SECTOR GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-[#D04A26] uppercase tracking-widest">
            Comprehensive Furniture Portfolio
          </span>
          <h2 className="text-3xl font-black text-gray-900 font-serif">
            12 Problem-Solving Categories for Bangladesh
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Every category has been chosen with a specific sector problem in mind — from ergonomic office worker health to factory safety and elderly prayer dignity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.slice(0, 6).map((cat) => (
            <div
              key={cat.id}
              onClick={() => onNavigate('catalog', { categoryId: cat.id })}
              className="group bg-white rounded-2xl border border-[#E5E0D8] overflow-hidden hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative h-44 overflow-hidden bg-gray-100">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex items-end">
                  <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {cat.name}
                  </h3>
                </div>
              </div>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {cat.shortDesc}
                  </p>
                  
                  <div className="mt-2.5 p-2 bg-[#F9F8F6] rounded-lg border border-[#E5E0D8]/60 text-[11px] text-gray-700">
                    <strong className="text-[#D04A26] block text-[10px] uppercase tracking-wider font-bold">
                      Key Problem Solved
                    </strong>
                    <span className="line-clamp-2">{cat.problemSolved}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#D04A26] group-hover:text-[#B03A1A]">
                  <span>Explore {cat.subcategories.length} Subcategories</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center px-6 py-3 bg-[#2D2926] hover:bg-[#1A1817] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
          >
            <span>View All 12 Categories & Subcategories</span>
            <ArrowRight className="w-4 h-4 ml-2 text-[#D04A26]" />
          </button>
        </div>
      </section>

      {/* FEATURED COMBO PACKAGES SPOTLIGHT */}
      <section className="bg-[#F4EFEA] py-16 border-y border-[#E5E0D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-block bg-[#D04A26] text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-xs uppercase tracking-widest">
                Our Core Differentiator
              </span>
              <h2 className="text-3xl font-black text-gray-900 font-serif">
                Combo Furniture Solutions (Packages)
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 max-w-xl">
                People don't buy furniture for the sake of furniture. They need a complete solution for their life stage or situation. Save time, decision stress, and money.
              </p>
            </div>

            <button
              onClick={() => onNavigate('packages')}
              className="inline-flex items-center bg-[#D04A26] hover:bg-[#B03A1A] text-white text-xs font-bold px-5 py-2.5 rounded-lg transition-all cursor-pointer shadow-xs"
            >
              <span>Explore All Packages</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </button>
          </div>

          {/* Packages Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onSelectPackage={onSelectPackage}
                onAddQuotePackage={onAddQuotePackage}
              />
            ))}
          </div>

        </div>
      </section>

      {/* POPULAR INDIVIDUAL PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-4">
          <div>
            <span className="text-xs font-extrabold text-[#D04A26] uppercase tracking-widest">
              Engineered Excellence
            </span>
            <h2 className="text-3xl font-black text-gray-900 font-serif">
              Featured Best Sellers
            </h2>
          </div>
          <button
            onClick={() => onNavigate('catalog')}
            className="text-xs font-bold text-[#D04A26] hover:underline inline-flex items-center"
          >
            <span>Browse Full Product Catalog</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onSelect={onSelectProduct}
              onAddQuote={onAddQuoteProduct}
              isInQuote={(quoteProductIds || []).includes(prod.id)}
            />
          ))}
        </div>
      </section>

      {/* WHY AKAND FURNITURE - COMPARISON TABLE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1A1817] text-white rounded-3xl p-8 lg:p-12 space-y-8 border-4 border-[#D04A26]">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#D04A26] uppercase tracking-widest">
              The Akand Difference
            </span>
            <h2 className="text-2xl sm:text-4xl font-black font-serif">
              Why Choose Akand Furniture Over Traditional Brands?
            </h2>
            <p className="text-xs text-gray-400">
              Unlike generic catalog brands in Bangladesh that focus strictly on showroom aesthetics, Akand Furniture is designed for real-world functionality and longevity.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 uppercase tracking-wider">
                  <th className="py-3 px-4 font-bold">Feature / Capability</th>
                  <th className="py-3 px-4 font-bold text-[#D04A26]">Akand Furniture</th>
                  <th className="py-3 px-4 font-bold">Conventional Brands</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800 text-gray-300">
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Core Philosophy</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">Problem-Solving & Sector Need</td>
                  <td className="py-3.5 px-4 text-gray-400">General Home Aesthetics Only</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Combo Package Solutions</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">Complete curated packages for Students, Startups, Seniors, Doctors</td>
                  <td className="py-3.5 px-4 text-gray-400">Single product selling only</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Specialized Sector Coverage</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">Garment Racks, ICU Beds, Namaz Chairs, WPC Walls</td>
                  <td className="py-3.5 px-4 text-gray-400">Limited home & simple desk furniture</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Dampness & Climate Proofing</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">Waterproof WPC & Powder Coated Anti-Corrosion Steel</td>
                  <td className="py-3.5 px-4 text-gray-400">Standard particle board subject to swelling</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-semibold text-white">Frame Warranty</td>
                  <td className="py-3.5 px-4 text-emerald-400 font-bold">Up to 10-Year Full Warranty</td>
                  <td className="py-3.5 px-4 text-gray-400">1 to 2 Years limited</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => onNavigate('about')}
              className="inline-flex items-center text-xs font-bold text-white bg-[#D04A26] hover:bg-[#B03A1A] px-6 py-3 rounded-xl transition-colors cursor-pointer"
            >
              <span>Read Comprehensive Rationale & Vision Report</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>

        </div>
      </section>

      {/* SHOWROOM CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#F9F8F6] rounded-2xl border border-[#E5E0D8] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-extrabold text-[#D04A26] uppercase tracking-wider">
              Experience In Person
            </span>
            <h3 className="text-2xl font-black text-gray-900 font-serif">
              Visit Our Showrooms in Dhaka, Chittagong & Sylhet
            </h3>
            <p className="text-xs text-gray-600 max-w-xl">
              Test ergonomic chairs, inspect solid teak veneers, sample WPC wall fluting, and consult with our interior design engineers for free.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('showrooms')}
              className="px-5 py-3 bg-[#2D2926] hover:bg-[#1A1817] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Find Nearest Showroom
            </button>
            <button
              onClick={() => onNavigate('interior')}
              className="px-5 py-3 bg-white border border-[#E5E0D8] hover:border-[#D04A26] text-gray-800 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Interior Solutions
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
