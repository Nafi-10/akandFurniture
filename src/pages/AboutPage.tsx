import React from 'react';
import { Award, ShieldCheck, Heart, Users, Target, CheckCircle2, FileText, Sparkles, Phone, ArrowRight, Building2, Flame } from 'lucide-react';
import { PageId } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';

interface AboutPageProps {
  onNavigate: (page: PageId, extraData?: any) => void;
  previousPage?: PageId;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, previousPage = 'home' }) => {
  return (
    <div className="space-y-8 pb-20">
      
      {/* Breadcrumb */}
      <Breadcrumb
        currentPage="about"
        pageTitle="About Akand Furniture & Problem Solved Report"
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner */}
        <div className="bg-[#2D2926] text-white rounded-3xl p-8 sm:p-12 border-4 border-[#D04A26] space-y-6 relative overflow-hidden">
          <div className="inline-flex items-center space-x-2 bg-[#D04A26]/20 border border-[#D04A26] px-3.5 py-1 rounded-full text-xs font-bold text-[#E56A48]">
            <Award className="w-3.5 h-3.5" />
            <span>Official Vision & Problem-Solving Whitepaper</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-serif text-white max-w-3xl leading-tight">
            Furniture Engineered to Solve Real-Life Problems in Bangladesh
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-3xl">
            In Bangladesh, furniture is too often bought based on mere visual appeal, ignoring critical environmental and physical realities—such as monsoon humidity destroying wood, tight square footage in urban apartments, chronic back pain in tech hubs, and knee strain among senior citizens during daily Namaz prayers. Akand Furniture was founded to change this paradigm.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 text-center border-t border-gray-700">
            <div>
              <span className="block text-2xl font-black text-amber-400 font-serif">100%</span>
              <span className="text-[11px] text-gray-400">Damp-Proof Solutions</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-amber-400 font-serif">15+</span>
              <span className="text-[11px] text-gray-400">Showrooms Nationwide</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-amber-400 font-serif">25,000+</span>
              <span className="text-[11px] text-gray-400">Homes & Offices Fitted</span>
            </div>
            <div>
              <span className="block text-2xl font-black text-amber-400 font-serif">4-Tier</span>
              <span className="text-[11px] text-gray-400">Combo Package System</span>
            </div>
          </div>
        </div>

        {/* Section 1: The Core Problems Solved in BD */}
        <div className="space-y-6">
          <div className="border-l-4 border-[#D04A26] pl-4">
            <h2 className="text-2xl font-black text-gray-900 font-serif">
              Why Specific Furniture Categories Were Engineered
            </h2>
            <p className="text-xs text-gray-600 mt-1">
              Directly addressing the environmental and socioeconomic bottlenecks faced in Dhaka, Chittagong, Sylhet, and across the nation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="p-2.5 bg-[#F4EFEA] rounded-xl w-fit text-[#D04A26] font-bold text-xs">
                PROBLEM #1: Monsoon Wall Dampness
              </div>
              <h3 className="font-bold text-base text-gray-900">WPC Wall Paneling & Waterproof SPC Flooring</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Bangladesh experiences intense humidity and saline groundwater seepage. Standard MDF or ply wood absorbs dampness, warps, and breeds fungus. Our 100% WPC (Wood-Plastic Composite) wall panels and SPC vinyl flooring create an impermeable shield against wall dampness.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="p-2.5 bg-[#F4EFEA] rounded-xl w-fit text-[#D04A26] font-bold text-xs">
                PROBLEM #2: High Rent & Small Square Footage
              </div>
              <h3 className="font-bold text-base text-gray-900">Hydraulic Lift Storage Beds & Loft Setups</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                With apartment rent escalating rapidly in Gulshan, Dhanmondi, and Uttara, extra room square footage is expensive. Our hydraulic lift storage beds turn dead bed space into 60 cu.ft. of dust-proof storage for winter quilts and extra luggage.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="p-2.5 bg-[#F4EFEA] rounded-xl w-fit text-[#D04A26] font-bold text-xs">
                PROBLEM #3: Chronic Back & Spine Pain
              </div>
              <h3 className="font-bold text-base text-gray-900">Ergonomic Chairs with Lumbar Support</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                As Bangladesh transitions into a software and IT export powerhouse, professionals sit 10+ hours daily. Non-ergonomic executive chairs lead to spine compression. Our breathable mesh chairs offer multi-point lumbar micro-adjustments.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="p-2.5 bg-[#F4EFEA] rounded-xl w-fit text-[#D04A26] font-bold text-xs">
                PROBLEM #4: Elderly Prayer Knee Pain
              </div>
              <h3 className="font-bold text-base text-gray-900">Senior Namaz Prayer Chairs with Recline</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Millions of elderly grandparents suffer from osteoarthritis, making prostration (Sujud) on floor mats extremely painful. Our Namaz chairs feature cushioned recline angles and integrated Quran rest tables at optimal knee heights.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="p-2.5 bg-[#F4EFEA] rounded-xl w-fit text-[#D04A26] font-bold text-xs">
                PROBLEM #5: Factory Clutter & ESD Damage
              </div>
              <h3 className="font-bold text-base text-gray-900">Industrial Racks & Anti-Static ESD Benches</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Garments and manufacturing factories lose efficiency due to cluttered storage and static electricity destroying electronic components. Our heavy-duty steel pallet racks hold up to 2.5 tons per level with ESD grounding mats.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-[#E5E0D8] space-y-3">
              <div className="p-2.5 bg-[#F4EFEA] rounded-xl w-fit text-[#D04A26] font-bold text-xs">
                PROBLEM #6: Messy Multiple Vendor Ordering
              </div>
              <h3 className="font-bold text-base text-gray-900">The 4-Tier Combo Package System</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Students, newly married couples, and startups waste weeks coordinating carpenters and delivery vans. Our 4-Tier packages (Economy, Standard, Premium, Luxury) offer pre-coordinated matching furniture with single-invoice delivery.
              </p>
            </div>

          </div>
        </div>

        {/* Section 2: Manufacturing & Quality Benchmark */}
        <div className="bg-[#F9F8F6] p-8 lg:p-10 rounded-3xl border border-[#E5E0D8] space-y-6">
          <h2 className="text-2xl font-black text-gray-900 font-serif text-center">
            Our Manufacturing & Craftsmanship Standards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-gray-700">
            <div className="space-y-2 bg-white p-5 rounded-2xl border border-gray-200">
              <div className="font-bold text-sm text-[#D04A26] flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1.5" />
                Kiln-Dried Timber & Lacquer
              </div>
              <p className="leading-relaxed">
                All solid Chittagong Teak and Mahogany undergo high-temperature kiln drying to reduce moisture below 12%, preventing seasonal swelling, splitting, or borer infestation.
              </p>
            </div>
            <div className="space-y-2 bg-white p-5 rounded-2xl border border-gray-200">
              <div className="font-bold text-sm text-[#D04A26] flex items-center">
                <Target className="w-4 h-4 mr-1.5" />
                Heavy Gauge Cold-Rolled Steel
              </div>
              <p className="leading-relaxed">
                Our steel workstations, filing cabinets, and industrial shelving use 1.2mm–2.0mm thick cold-rolled steel coated in electro-static anti-rust powder paint.
              </p>
            </div>
            <div className="space-y-2 bg-white p-5 rounded-2xl border border-gray-200">
              <div className="font-bold text-sm text-[#D04A26] flex items-center">
                <Users className="w-4 h-4 mr-1.5" />
                Dhaka & Chittagong Direct Assembly
              </div>
              <p className="leading-relaxed">
                Our in-house master technicians carry specialized leveling tools to ensure seamless assembly at your home or commercial office space.
              </p>
            </div>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center space-y-4 pt-4">
          <h3 className="text-xl font-bold font-serif text-gray-900">
            Ready to solve your furniture & space challenges?
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('problem-solver')}
              className="px-6 py-3 bg-[#D04A26] hover:bg-[#B03A1A] text-white text-xs font-bold rounded-2xl transition-all shadow-sm cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Try Interactive Problem Solver</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('packages')}
              className="px-6 py-3 bg-[#2D2926] hover:bg-black text-white text-xs font-bold rounded-2xl transition-all shadow-sm cursor-pointer inline-flex items-center space-x-2"
            >
              <span>Explore Combo Packages</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
