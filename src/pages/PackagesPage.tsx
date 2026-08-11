import React, { useState } from 'react';
import { PackageCheck, Check, Sparkles, Plus, Info, ArrowRight, ShieldCheck, HeartHandshake } from 'lucide-react';
import { PageId, ComboPackage } from '../types';
import { COMBO_PACKAGES } from '../data/packagesData';
import { PackageCard } from '../components/PackageCard';
import { Breadcrumb } from '../components/Breadcrumb';

interface PackagesPageProps {
  onNavigate: (page: PageId, extraData?: any) => void;
  onSelectPackage: (pkg: ComboPackage, tierName: string) => void;
  onAddQuotePackage: (pkg: ComboPackage, tierName: string) => void;
  previousPage?: PageId;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({
  onNavigate,
  onSelectPackage,
  onAddQuotePackage,
  previousPage = 'home'
}) => {
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const tags = ['all', 'Students', 'Newly Married', 'Startups', 'Senior Citizens', 'Healthcare', 'Restaurants'];

  const filteredPackages = COMBO_PACKAGES.filter(pkg => {
    if (selectedTag === 'all') return true;
    return (pkg.categoryTag || '').toLowerCase().includes(selectedTag.toLowerCase());
  });

  return (
    <div className="space-y-8 pb-20">
      
      {/* Breadcrumb */}
      <Breadcrumb
        currentPage="packages"
        pageTitle="Combo Furniture Packages"
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner Section */}
        <div className="bg-[#2D2926] text-white rounded-3xl p-8 sm:p-12 border-4 border-[#D04A26] relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            
            <div className="inline-flex items-center space-x-2 bg-[#D04A26]/20 border border-[#D04A26] px-3.5 py-1 rounded-full text-xs font-bold text-[#E56A48]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The #1 Differentiator in Bangladesh Furniture</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-serif text-white tracking-tight">
              Combo Furniture Solutions
            </h1>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Why spend weeks hunting individual items from 10 different shops? Our curated combo packages give students, newly married couples, startups, doctors, and senior citizens complete coordinated setups with a single order.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs">
              <span className="flex items-center text-amber-300 font-medium">
                ✓ Up to 15% Combo Discount
              </span>
              <span className="flex items-center text-amber-300 font-medium">
                ✓ Free Installation in Dhaka & Chittagong
              </span>
              <span className="flex items-center text-amber-300 font-medium">
                ✓ Single Delivery Invoice
              </span>
            </div>

          </div>
        </div>

        {/* Category Tag Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedTag === tag
                  ? 'bg-[#D04A26] text-white shadow-xs'
                  : 'bg-[#F4EFEA] text-gray-700 hover:bg-[#EAE2D8]'
              }`}
            >
              {tag === 'all' ? 'All Problem Packages' : `${tag} Packages`}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPackages.map((pkg) => (
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              onSelectPackage={onSelectPackage}
              onAddQuotePackage={onAddQuotePackage}
            />
          ))}
        </div>

      </div>
    </div>
  );
};
