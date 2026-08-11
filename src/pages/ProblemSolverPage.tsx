import React, { useState } from 'react';
import { ShieldAlert, ArrowRight, Check, Sparkles, Plus, Building2, Heart, Users, GraduationCap, Factory, Stethoscope, Coffee } from 'lucide-react';
import { PageId, Product, ComboPackage } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { COMBO_PACKAGES } from '../data/packagesData';
import { PRODUCTS } from '../data/categoriesData';

interface ProblemSolverPageProps {
  onNavigate: (page: PageId, extraData?: any) => void;
  onSelectProduct: (product: Product) => void;
  onAddQuoteProduct: (product: Product) => void;
  onAddQuotePackage: (pkg: ComboPackage, tierName: string) => void;
  previousPage?: PageId;
}

export const ProblemSolverPage: React.FC<ProblemSolverPageProps> = ({
  onNavigate,
  onSelectProduct,
  onAddQuoteProduct,
  onAddQuotePackage,
  previousPage = 'home'
}) => {
  const [activePersonaId, setActivePersonaId] = useState<string>('startup');

  const personas = [
    {
      id: 'startup',
      label: 'Startup & Office Founder',
      icon: <Building2 className="w-5 h-5 text-[#D04A26]" />,
      headline: 'Unorganized office layout & employee back pain slowing down work',
      description: 'Thousands of startups in Bangladesh struggle to buy desks and chairs from multiple vendors. Cheap chairs cause chronic back pain while chaotic wiring hampers focus.',
      packageMatchId: 'pkg-startup',
      recommendedProductIds: ['af-exec-01', 'af-desk-exec-02', 'af-workstation-4p']
    },
    {
      id: 'elderly',
      label: 'Elderly Parent & Senior Care',
      icon: <Heart className="w-5 h-5 text-[#D04A26]" />,
      headline: 'Elderly parents struggling with low sofas, high beds & Namaz prayer knees',
      description: 'Bangladesh has millions of elderly citizens with arthritis or knee pain. Conventional furniture ignores their physical and spiritual needs during daily Salat prayers.',
      packageMatchId: 'pkg-elderly',
      recommendedProductIds: ['af-namaz-chair', 'af-bed-hydraulic']
    },
    {
      id: 'couple',
      label: 'Newly Married Couple',
      icon: <Users className="w-5 h-5 text-[#D04A26]" />,
      headline: 'Overwhelmed by home furniture decisions & budget overruns',
      description: 'Setting up a new home in Dhaka or Chittagong is stressful. Buying room by room leads to mismatched timber colors and wasted space.',
      packageMatchId: 'pkg-couple',
      recommendedProductIds: ['af-bed-hydraulic', 'af-kit-modular-l']
    },
    {
      id: 'student',
      label: 'Student in Rented Mess/Dorm',
      icon: <GraduationCap className="w-5 h-5 text-[#D04A26]" />,
      headline: 'Studying on beds or dining tables causing poor posture & eye strain',
      description: 'Millions of students move away to cities like Dhaka or Sylhet. They live in small mess rooms with no dedicated study posture support.',
      packageMatchId: 'pkg-student',
      recommendedProductIds: ['af-kids-loft-bed', 'af-exec-01']
    },
    {
      id: 'factory',
      label: 'Garments & Factory Owner',
      icon: <Factory className="w-5 h-5 text-[#D04A26]" />,
      headline: 'Dangerous factory floor clutter, lost tools & static component damage',
      description: 'Raw materials stored unsafely lead to accidents and product damage. Electronics manufacturing requires anti-static ESD protection.',
      packageMatchId: null,
      recommendedProductIds: ['af-ind-rack-01', 'af-ind-esd-bench']
    },
    {
      id: 'doctor',
      label: 'Doctor Consultation Chamber',
      icon: <Stethoscope className="w-5 h-5 text-[#D04A26]" />,
      headline: 'Establishing a private doctor chamber with proper patient exam beds',
      description: 'Doctors setting up chambers need hygiene-certified consultation desks, patient chairs, and medical examination couches in a single invoice.',
      packageMatchId: 'pkg-doctor',
      recommendedProductIds: ['af-hosp-bed-elec']
    }
  ];

  const activePersona = personas.find(p => p.id === activePersonaId) || personas[0];
  const matchedPackage = activePersona.packageMatchId 
    ? COMBO_PACKAGES.find(p => p.id === activePersona.packageMatchId)
    : null;
  const matchedProducts = PRODUCTS.filter(p => (activePersona?.recommendedProductIds || []).includes(p.id));

  return (
    <div className="space-y-8 pb-20">
      
      {/* Breadcrumb */}
      <Breadcrumb
        currentPage="problem-solver"
        pageTitle="Problem-Solver Finder"
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 bg-[#D04A26]/10 text-[#D04A26] px-3.5 py-1 rounded-full text-xs font-bold">
            <ShieldAlert className="w-4 h-4" />
            <span>Interactive Furniture Persona Matcher</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 font-serif">
            What Problem Are You Trying to Solve?
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Select your current situation below. We match you directly with the exact furniture setup engineered to solve your pain point.
          </p>
        </div>

        {/* Persona Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {personas.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePersonaId(p.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                activePersonaId === p.id
                  ? 'bg-white border-2 border-[#D04A26] shadow-md'
                  : 'bg-[#F9F8F6] border-[#E5E0D8] hover:bg-[#F4EFEA]'
              }`}
            >
              <div className="p-2 bg-[#F4EFEA] rounded-xl w-fit">
                {p.icon}
              </div>
              <span className={`text-xs font-bold leading-tight ${
                activePersonaId === p.id ? 'text-[#D04A26]' : 'text-gray-800'
              }`}>
                {p.label}
              </span>
            </button>
          ))}
        </div>

        {/* Active Solution Panel */}
        <div className="bg-white rounded-3xl border-2 border-[#E5E0D8] p-6 lg:p-10 space-y-8 shadow-sm">
          
          <div className="border-b border-gray-100 pb-6 space-y-2">
            <span className="text-xs font-bold text-[#D04A26] uppercase tracking-widest block">
              Problem Analysis for {activePersona.label}
            </span>
            <h2 className="text-2xl font-black text-gray-900 font-serif">
              "{activePersona.headline}"
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-3xl">
              {activePersona.description}
            </p>
          </div>

          {/* Matched Combo Package if exists */}
          {matchedPackage && (
            <div className="p-6 bg-[#F9F8F6] rounded-2xl border border-[#E5E0D8] space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-extrabold bg-[#D04A26] text-white px-2 py-0.5 rounded-xs uppercase">
                    Recommended Combo Solution
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-1">{matchedPackage.title}</h3>
                </div>
                <button
                  onClick={() => onAddQuotePackage(matchedPackage, matchedPackage.tiers[0].tierName)}
                  className="px-4 py-2 bg-[#D04A26] hover:bg-[#B03A1A] text-white text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer w-fit"
                >
                  <Plus className="w-3.5 h-3.5 inline mr-1" />
                  Add Combo to Quote Request
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                {matchedPackage.tiers.map((t) => (
                  <div key={t.tierName} className="bg-white p-4 rounded-xl border border-gray-200 text-xs space-y-2">
                    <div className="flex justify-between items-center font-bold text-gray-900 border-b pb-2">
                      <span>{t.tierName} Tier</span>
                      <span className="text-[#D04A26]">৳ {t.priceBDT.toLocaleString()}</span>
                    </div>
                    <ul className="space-y-1 text-gray-600">
                      {t.items.slice(0, 3).map((item, i) => (
                        <li key={i}>• {item.quantity}x {item.name}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matched Individual Products */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">
              Key Engineered Products for This Solution
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {matchedProducts.map((prod) => (
                <div key={prod.id} className="bg-[#F9F8F6] p-4 rounded-2xl border border-[#E5E0D8] space-y-3">
                  <img src={prod.images[0]} alt={prod.name} className="w-full h-36 object-cover rounded-xl" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{prod.name}</h4>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-1">{prod.problemSolved}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                    <span className="font-black text-gray-900 text-sm">৳ {prod.priceBDT.toLocaleString()}</span>
                    <button
                      onClick={() => onAddQuoteProduct(prod)}
                      className="px-3 py-1.5 bg-[#D04A26] text-white text-xs font-bold rounded-lg"
                    >
                      Add Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
