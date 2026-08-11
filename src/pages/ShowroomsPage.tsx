import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, ExternalLink, Navigation, Building2, Check, Sparkles, MessageCircle } from 'lucide-react';
import { PageId } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';

interface ShowroomsPageProps {
  onNavigate: (page: PageId, extraData?: any) => void;
  previousPage?: PageId;
}

export const ShowroomsPage: React.FC<ShowroomsPageProps> = ({ onNavigate, previousPage = 'home' }) => {
  const [selectedCity, setSelectedCity] = useState<string>('all');

  const showrooms = [
    {
      id: 'sh-gulshan',
      name: 'Gulshan Flagship Experience Center',
      city: 'Dhaka',
      area: 'Gulshan 2',
      address: 'House 14, Road 113, Block SE(F), Gulshan-2, Dhaka-1212',
      phone: '+880 1711-998877',
      manager: 'Engr. Tanvir Ahmed',
      hours: 'Saturday – Thursday: 10:00 AM – 8:30 PM (Friday Closed)',
      highlights: ['Full Office Workstation Mockups', 'WPC Wall Panel Live Display', 'Hydraulic Bed Lift Test Unit', 'Ergonomic Chair Fitting Lounge'],
      mapQuery: 'Gulshan 2 Dhaka Bangladesh'
    },
    {
      id: 'sh-dhanmondi',
      name: 'Dhanmondi Furniture Studio',
      city: 'Dhaka',
      area: 'Dhanmondi',
      address: 'Plot 45, Road 27 (Old), Mirpur Road, Dhanmondi, Dhaka-1209',
      phone: '+880 1711-887766',
      manager: 'Mahfuzur Rahman',
      hours: 'Saturday – Thursday: 10:00 AM – 8:30 PM (Tuesday Closed)',
      highlights: ['Student & Startup Combo Setups', 'Namaz Prayer Chair Display', 'Modular Kitchen Finishes'],
      mapQuery: 'Dhanmondi 27 Dhaka Bangladesh'
    },
    {
      id: 'sh-uttara',
      name: 'Uttara Corporate Display Center',
      city: 'Dhaka',
      area: 'Uttara',
      address: 'Sector 7, Sonargaon Janapath Road, Uttara, Dhaka-1230',
      phone: '+880 1711-776655',
      manager: 'Asif Chowdhury',
      hours: 'Saturday – Thursday: 10:00 AM – 8:30 PM',
      highlights: ['Industrial Pallet Rack Models', 'Hospital Exam Beds', 'Executive Office Suites'],
      mapQuery: 'Uttara Sector 7 Dhaka Bangladesh'
    },
    {
      id: 'sh-chittagong',
      name: 'Chittagong Agrabad Branch',
      city: 'Chittagong',
      area: 'Agrabad C/A',
      address: 'Akand Tower, 88 Agrabad Commercial Area, Chittagong-4100',
      phone: '+880 1819-445566',
      manager: 'Sultan Mahmud',
      hours: 'Saturday – Thursday: 9:30 AM – 8:00 PM',
      highlights: ['Garments Heavy Storage Racks', 'Waterproof SPC Flooring', 'Living Room Combos'],
      mapQuery: 'Agrabad Commercial Area Chittagong Bangladesh'
    },
    {
      id: 'sh-sylhet',
      name: 'Sylhet Zindabazar Showroom',
      city: 'Sylhet',
      area: 'Zindabazar',
      address: 'City Center Market, 2nd Floor, Zindabazar, Sylhet-3100',
      phone: '+880 1712-332211',
      manager: 'Anwar Hossain',
      hours: 'Saturday – Thursday: 10:00 AM – 8:00 PM',
      highlights: ['Newly Married Bedroom Combos', 'WPC Ceiling Displays', 'Recliner Sofas'],
      mapQuery: 'Zindabazar Sylhet Bangladesh'
    }
  ];

  const filteredShowrooms = showrooms.filter(sh => {
    if (selectedCity === 'all') return true;
    return sh.city.toLowerCase() === selectedCity.toLowerCase();
  });

  return (
    <div className="space-y-8 pb-20">
      
      {/* Breadcrumb */}
      <Breadcrumb
        currentPage="showrooms"
        pageTitle="Showrooms & Experience Centers"
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Banner */}
        <div className="bg-[#2D2926] text-white rounded-3xl p-8 sm:p-12 border-4 border-[#D04A26] space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#D04A26]/20 border border-[#D04A26] px-3.5 py-1 rounded-full text-xs font-bold text-[#E56A48]">
            <Building2 className="w-3.5 h-3.5" />
            <span>Touch, Feel & Test Before Ordering</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-serif text-white">
            Experience Our Products Live
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
            Visit any of our flagship experience centers across Dhaka, Chittagong, and Sylhet to test ergonomic lumbar support chairs, hydraulic bed lift mechanisms, and WPC damp-proof panel finishes.
          </p>

          <div className="flex flex-wrap gap-3 pt-2 text-xs">
            <span className="bg-[#D04A26] text-white font-bold px-3 py-1 rounded-full">
              Dhaka (Gulshan, Dhanmondi, Uttara)
            </span>
            <span className="bg-[#D04A26] text-white font-bold px-3 py-1 rounded-full">
              Chittagong (Agrabad)
            </span>
            <span className="bg-[#D04A26] text-white font-bold px-3 py-1 rounded-full">
              Sylhet (Zindabazar)
            </span>
          </div>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center space-x-2">
          {['all', 'Dhaka', 'Chittagong', 'Sylhet'].map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCity === city
                  ? 'bg-[#D04A26] text-white shadow-xs'
                  : 'bg-[#F4EFEA] text-gray-700 hover:bg-[#EAE2D8]'
              }`}
            >
              {city === 'all' ? 'All Locations' : city}
            </button>
          ))}
        </div>

        {/* Showrooms Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredShowrooms.map((sh) => (
            <div key={sh.id} className="bg-white rounded-3xl border border-[#E5E0D8] p-6 lg:p-8 space-y-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-extrabold bg-[#F4EFEA] text-[#D04A26] uppercase px-2.5 py-1 rounded-md">
                      {sh.city} • {sh.area}
                    </span>
                    <h2 className="text-xl font-bold text-gray-900 font-serif mt-2">{sh.name}</h2>
                  </div>
                  <Navigation className="w-5 h-5 text-[#D04A26] flex-shrink-0" />
                </div>

                <div className="space-y-2.5 text-xs text-gray-700 pt-2 border-t border-gray-100">
                  <div className="flex items-start space-x-2.5">
                    <MapPin className="w-4 h-4 text-[#D04A26] flex-shrink-0 mt-0.5" />
                    <span>{sh.address}</span>
                  </div>

                  <div className="flex items-center space-x-2.5">
                    <Phone className="w-4 h-4 text-[#D04A26] flex-shrink-0" />
                    <span className="font-bold text-gray-900">{sh.phone}</span>
                  </div>

                  <div className="flex items-center space-x-2.5">
                    <Clock className="w-4 h-4 text-[#D04A26] flex-shrink-0" />
                    <span>{sh.hours}</span>
                  </div>

                  <div className="flex items-center space-x-2.5 text-gray-500">
                    <Building2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span>Showroom In-Charge: <strong className="text-gray-800">{sh.manager}</strong></span>
                  </div>
                </div>

                {/* Highlights */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-gray-900 uppercase block mb-1.5">Live Mockups On Display:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {sh.highlights.map((h, i) => (
                      <span key={i} className="text-[10px] bg-[#F9F8F6] border border-[#E5E0D8] text-gray-700 px-2 py-0.5 rounded-md font-medium">
                        ✓ {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/8801711998877?text=Hello%20Akand%20Furniture,%20I%20want%20to%20visit%20the%20${encodeURIComponent(sh.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Visit on WhatsApp</span>
                </a>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sh.mapQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 bg-[#F4EFEA] hover:bg-[#EAE2D8] text-gray-900 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};
