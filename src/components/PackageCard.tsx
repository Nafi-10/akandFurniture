import React, { useState } from 'react';
import { Check, ShieldCheck, ArrowRight, Sparkles, Plus } from 'lucide-react';
import { ComboPackage } from '../types';

interface PackageCardProps {
  pkg: ComboPackage;
  onSelectPackage: (pkg: ComboPackage, tierName: string) => void;
  onAddQuotePackage: (pkg: ComboPackage, tierName: string) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({
  pkg,
  onSelectPackage,
  onAddQuotePackage
}) => {
  const [selectedTierIndex, setSelectedTierIndex] = useState(() => {
    const popularIndex = pkg.tiers.findIndex(t => t.popularChoice);
    return popularIndex !== -1 ? popularIndex : 0;
  });

  const activeTier = pkg.tiers[selectedTierIndex] || pkg.tiers[0];

  return (
    <div className="bg-white rounded-2xl border-2 border-[#E5E0D8] hover:border-[#D04A26] transition-all overflow-hidden shadow-sm hover:shadow-xl flex flex-col h-full">
      
      {/* Header Banner */}
      <div className="relative h-48 bg-gray-900 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.title}
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex flex-col justify-end">
          <span className="inline-block bg-[#D04A26] text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-sm w-fit mb-2">
            {pkg.categoryTag} Combo
          </span>
          <h3 className="text-xl font-black text-white leading-snug">
            {pkg.title}
          </h3>
          <p className="text-xs text-gray-300 line-clamp-1 mt-0.5">
            {pkg.targetAudience}
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1 justify-between space-y-4">
        
        {/* Problem Solved Note */}
        <div className="bg-[#F9F8F6] p-3 rounded-xl border border-[#E5E0D8]">
          <span className="text-[10px] font-extrabold text-[#D04A26] uppercase tracking-wider block mb-1">
            Why Choose This Package?
          </span>
          <p className="text-xs text-gray-700 leading-relaxed">
            {pkg.problemSolved}
          </p>
        </div>

        {/* Tier Selector Buttons */}
        <div>
          <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
            Select Package Tier
          </label>
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F4EFEA] rounded-xl">
            {pkg.tiers.map((t, idx) => (
              <button
                key={t.tierName}
                onClick={() => setSelectedTierIndex(idx)}
                className={`py-2 px-2 rounded-lg text-xs font-bold transition-all text-center cursor-pointer relative ${
                  selectedTierIndex === idx
                    ? 'bg-white text-[#D04A26] shadow-xs border border-[#D04A26]/30'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span>{t.tierName}</span>
                {t.popularChoice && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#D04A26]"></span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Active Tier Included Items */}
        <div className="space-y-2 flex-1">
          <div className="flex justify-between items-center text-xs font-bold text-gray-900 border-b border-gray-100 pb-1.5">
            <span>Included Items ({activeTier.items.length})</span>
            <span className="text-[#D04A26]">{activeTier.tierName} Tier</span>
          </div>
          <ul className="space-y-1.5 text-xs text-gray-700">
            {activeTier.items.map((item, i) => (
              <li key={i} className="flex items-start">
                <Check className="w-3.5 h-3.5 text-emerald-600 mr-2 flex-shrink-0 mt-0.5" />
                <span className="flex-1">
                  <strong className="text-gray-900">{item.quantity}x</strong> {item.name}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Key Benefits Tags */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {activeTier.keyBenefits.map((benefit, i) => (
            <span key={i} className="text-[10px] font-semibold bg-gray-100 text-gray-700 px-2 py-0.5 rounded-md">
              ✓ {benefit}
            </span>
          ))}
        </div>

        {/* Pricing & Order Action */}
        <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-gray-400 block uppercase font-bold">
              Combo Set Price
            </span>
            <span className="text-xl font-black text-gray-900">
              ৳ {activeTier.priceBDT.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSelectPackage(pkg, activeTier.tierName)}
              className="px-3 py-2 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
            >
              Details
            </button>

            <button
              onClick={() => onAddQuotePackage(pkg, activeTier.tierName)}
              className="inline-flex items-center px-4 py-2 bg-[#D04A26] hover:bg-[#B03A1A] text-white text-xs font-bold rounded-lg transition-all shadow-xs hover:shadow-md cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add Package
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
