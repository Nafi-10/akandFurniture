import React, { useState } from 'react';
import { Sparkles, Check, Plus, ShieldCheck, Truck, ArrowLeft, ArrowRight, Info, HeartHandshake, PackageCheck } from 'lucide-react';
import { PageId, ComboPackage } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';

interface PackageDetailPageProps {
  pkg: ComboPackage;
  onNavigate: (page: PageId, extraData?: any) => void;
  onAddQuotePackage: (pkg: ComboPackage, tierName: string, quantity?: number) => void;
  previousPage?: PageId;
}

export const PackageDetailPage: React.FC<PackageDetailPageProps> = ({
  pkg,
  onNavigate,
  onAddQuotePackage,
  previousPage = 'packages'
}) => {
  const [activeTierName, setActiveTierName] = useState<string>(pkg.tiers[0].tierName);

  const activeTier = pkg.tiers.find(t => t.tierName.toLowerCase() === activeTierName.toLowerCase()) || pkg.tiers[0];

  return (
    <div className="space-y-8 pb-20">
      
      {/* Breadcrumb */}
      <Breadcrumb
        currentPage="package-detail"
        pageTitle={pkg.title}
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Overview Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Package Image */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#E5E0D8] bg-white shadow-sm">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-80 sm:h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-[#D04A26] text-white text-xs font-extrabold uppercase px-3 py-1 rounded-md shadow-xs">
                {pkg.categoryTag} Combo
              </div>
            </div>

            {/* Value Callouts */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-white rounded-2xl border border-[#E5E0D8] space-y-1">
                <span className="block text-xs font-bold text-[#D04A26]">15% Off</span>
                <span className="text-[10px] text-gray-500">Combo Discount</span>
              </div>
              <div className="p-3 bg-white rounded-2xl border border-[#E5E0D8] space-y-1">
                <span className="block text-xs font-bold text-gray-900">1 Invoice</span>
                <span className="text-[10px] text-gray-500">Single Delivery</span>
              </div>
              <div className="p-3 bg-white rounded-2xl border border-[#E5E0D8] space-y-1">
                <span className="block text-xs font-bold text-gray-900">Free Setup</span>
                <span className="text-[10px] text-gray-500">In Dhaka & CTG</span>
              </div>
            </div>
          </div>

          {/* Details & Tier Selection */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#D04A26] uppercase tracking-widest block">
                Targeted Problem Solution
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-gray-900 font-serif">
                {pkg.title}
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {pkg.description}
              </p>
            </div>

            {/* Key Problem Solved Box */}
            <div className="p-4 bg-[#F4EFEA] rounded-2xl border border-[#EAE2D8] space-y-1.5">
              <div className="flex items-center space-x-2 text-xs font-bold text-[#D04A26]">
                <ShieldCheck className="w-4 h-4" />
                <span>Primary Pain Point Solved:</span>
              </div>
              <p className="text-xs text-gray-800 font-medium">
                {pkg.problemSolved}
              </p>
            </div>

            {/* Tier Switcher Pills */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-gray-900 block">
                Select Package Tier (4 Budget Options):
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {pkg.tiers.map((t) => (
                  <button
                    key={t.tierName}
                    onClick={() => setActiveTierName(t.tierName)}
                    className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                      activeTierName.toLowerCase() === t.tierName.toLowerCase()
                        ? 'bg-[#2D2926] text-white border-[#2D2926] shadow-md'
                        : 'bg-white text-gray-800 border-[#E5E0D8] hover:bg-[#F4EFEA]'
                    }`}
                  >
                    <span className="block text-xs font-bold">{t.tierName}</span>
                    <span className={`text-[11px] font-extrabold block mt-0.5 ${
                      activeTierName.toLowerCase() === t.tierName.toLowerCase() ? 'text-amber-400' : 'text-[#D04A26]'
                    }`}>
                      ৳ {(t.priceBDT / 1000).toFixed(0)}k
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Tier Pricing & CTA */}
            <div className="p-6 bg-white rounded-3xl border-2 border-[#D04A26] space-y-4 shadow-sm">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-xs font-bold text-gray-500 block">
                    {activeTier.tierName} Tier Total Price
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-gray-900 font-serif">
                    ৳ {activeTier.priceBDT.toLocaleString()}
                  </span>
                </div>
                <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                  In Stock & Ready for Assembly
                </span>
              </div>

              <button
                onClick={() => onAddQuotePackage(pkg, activeTier.tierName)}
                className="w-full py-3.5 bg-[#D04A26] hover:bg-[#B03A1A] text-white text-sm font-bold rounded-2xl shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <Plus className="w-5 h-5" />
                <span>Add {activeTier.tierName} Package to Quote Request</span>
              </button>
            </div>

          </div>

        </div>

        {/* Included Items Breakdown for Active Tier */}
        <div className="bg-white rounded-3xl border border-[#E5E0D8] p-6 sm:p-10 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 pb-4 gap-2">
            <div>
              <h2 className="text-2xl font-bold font-serif text-gray-900">
                Included Furniture Items in {activeTier.tierName} Tier
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                All components are pre-finished in matching Chittagong Teak / Deep Mahogany lacquer or Matte Black powdercoat.
              </p>
            </div>
            <span className="text-xs font-black bg-[#F4EFEA] text-[#D04A26] px-3 py-1 rounded-lg w-fit">
              {activeTier.items.length} Distinct Products
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeTier.items.map((item, idx) => (
              <div key={idx} className="p-5 bg-[#F9F8F6] rounded-2xl border border-[#E5E0D8] space-y-2">
                <div className="flex justify-between items-start">
                  <span className="w-6 h-6 rounded-full bg-[#D04A26] text-white text-xs font-extrabold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-bold text-gray-700 bg-white px-2 py-0.5 rounded-md border border-gray-200">
                    Qty: {item.quantity}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-gray-900 pt-1">{item.name}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{item.specs}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
