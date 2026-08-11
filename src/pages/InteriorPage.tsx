import React, { useState } from 'react';
import { Layers, Check, ShieldCheck, Plus, Sparkles, MessageSquare, ArrowRight, Ruler, Wrench } from 'lucide-react';
import { PageId, InteriorSolutionItem } from '../types';
import { INTERIOR_SOLUTIONS } from '../data/interiorData';
import { Breadcrumb } from '../components/Breadcrumb';

interface InteriorPageProps {
  onNavigate: (page: PageId, extraData?: any) => void;
  onAddQuoteInterior: (item: InteriorSolutionItem, sqFt: number) => void;
  previousPage?: PageId;
}

export const InteriorPage: React.FC<InteriorPageProps> = ({
  onNavigate,
  onAddQuoteInterior,
  previousPage = 'home'
}) => {
  const [selectedSqFt, setSelectedSqFt] = useState<Record<string, number>>({
    'int-wpc-panel': 250,
    'int-false-ceiling': 500,
    'int-spc-flooring': 600,
    'int-wpc-doors': 80
  });

  const handleSqFtChange = (id: string, val: number) => {
    setSelectedSqFt(prev => ({ ...prev, [id]: Math.max(10, val) }));
  };

  return (
    <div className="space-y-8 pb-20">
      
      {/* Breadcrumb */}
      <Breadcrumb
        currentPage="interior"
        pageTitle="Interior Solutions (WPC, Ceiling, Doors, Flooring)"
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Hero Section */}
        <div className="relative rounded-3xl bg-[#1A1817] text-white p-8 lg:p-12 overflow-hidden border-4 border-[#D04A26]">
          <div className="absolute inset-0 opacity-30">
            <img
              src="/src/assets/images/akand_interior_solutions_1786409196055.jpg"
              alt="Interior Solutions"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center space-x-2 bg-[#D04A26]/20 border border-[#D04A26] px-3.5 py-1 rounded-full text-xs font-bold text-[#E56A48]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>End-to-End Interior Architecture</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black font-serif tracking-tight text-white">
              End the Multiple Vendor Nightmare.
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              No need to deal with separate carpenters, ceiling contractors, flooring suppliers, and door shops. Akand Furniture provides 100% damp-proof WPC wall paneling, acoustic false ceilings, waterproof SPC flooring, and solid doors under one roof.
            </p>
          </div>
        </div>

        {/* Interior Solutions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INTERIOR_SOLUTIONS.map((item) => {
            const sqFt = selectedSqFt[item.id] || 200;
            const estimatedCost = sqFt * item.pricePerSqFtBDT;

            return (
              <div key={item.id} className="bg-white rounded-3xl border border-[#E5E0D8] overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between">
                
                <div className="relative h-56 bg-gray-100 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#D04A26] text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md">
                    {item.type}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-gray-900 font-serif">{item.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>

                    {/* Materials Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.materials.map((mat, i) => (
                        <span key={i} className="text-[10px] font-semibold bg-[#F4EFEA] text-gray-800 px-2 py-0.5 rounded-md">
                          {mat}
                        </span>
                      ))}
                    </div>

                    {/* Benefits List */}
                    <div className="pt-3 space-y-1.5">
                      <span className="text-[11px] font-bold text-[#D04A26] uppercase tracking-wider block">Key Benefits</span>
                      <ul className="space-y-1 text-xs text-gray-700">
                        {item.benefits.map((b, i) => (
                          <li key={i} className="flex items-start">
                            <Check className="w-3.5 h-3.5 text-emerald-600 mr-2 flex-shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Calculator Box */}
                  <div className="p-4 bg-[#F9F8F6] rounded-2xl border border-[#E5E0D8] space-y-3 pt-3">
                    <div className="flex justify-between items-center text-xs font-bold text-gray-900">
                      <span>Rate Per Sq. Ft.:</span>
                      <span className="text-[#D04A26] font-black">৳ {item.pricePerSqFtBDT} / sq ft</span>
                    </div>

                    <div>
                      <label className="text-[11px] text-gray-600 font-semibold block mb-1">
                        Enter Approximate Coverage Area (Sq. Ft.):
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="number"
                          value={sqFt}
                          onChange={(e) => handleSqFtChange(item.id, Number(e.target.value))}
                          className="w-28 bg-white border border-[#E5E0D8] text-xs font-bold px-3 py-1.5 rounded-lg focus:outline-hidden focus:border-[#D04A26]"
                        />
                        <span className="text-xs text-gray-500 font-medium">sq. ft.</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                      <span>Estimated Material Cost:</span>
                      <span className="text-lg text-[#D04A26]">৳ {estimatedCost.toLocaleString()}</span>
                    </div>

                    <button
                      onClick={() => onAddQuoteInterior(item, sqFt)}
                      className="w-full py-2.5 bg-[#D04A26] hover:bg-[#B03A1A] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-xs flex items-center justify-center space-x-1"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add {sqFt} Sq. Ft. To Quote Request</span>
                    </button>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
