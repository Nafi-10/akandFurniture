import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowUpRight, MessageSquare } from 'lucide-react';
import { PageId } from '../types';
import { BRAND_INFO } from '../data/brandInfo';
import { CATEGORIES } from '../data/categoriesData';

interface FooterProps {
  onNavigate: (page: PageId, extraData?: any) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1A1817] text-gray-300 pt-16 pb-24 md:pb-12 border-t-4 border-[#D04A26]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Feature Highlights Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-gray-800 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <div className="w-10 h-10 rounded-lg bg-[#D04A26]/10 text-[#D04A26] flex items-center justify-center mb-3">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-white font-semibold text-sm">3 to 10 Year Warranty</h4>
            <p className="text-xs text-gray-400 mt-1">Full replacement and repair service guarantees on all furniture frames.</p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <div className="w-10 h-10 rounded-lg bg-[#D04A26]/10 text-[#D04A26] flex items-center justify-center mb-3">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="text-white font-semibold text-sm">Rapid Turnaround Setup</h4>
            <p className="text-xs text-gray-400 mt-1">48-hour delivery & installation for office, hospital, and home combo packages.</p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <div className="w-10 h-10 rounded-lg bg-[#D04A26]/10 text-[#D04A26] flex items-center justify-center mb-3">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="text-white font-semibold text-sm">5 Showrooms Nationwide</h4>
            <p className="text-xs text-gray-400 mt-1">Visit Gulshan, Dhanmondi, Uttara, Chittagong or Sylhet branches.</p>
          </div>

          <div className="flex flex-col items-center md:items-start">
            <div className="w-10 h-10 rounded-lg bg-[#D04A26]/10 text-[#D04A26] flex items-center justify-center mb-3">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h4 className="text-white font-semibold text-sm">WhatsApp Consultation</h4>
            <p className="text-xs text-gray-400 mt-1">Direct message our interior engineers for custom space planning support.</p>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center mr-2.5">
                <span className="text-[#D04A26] font-serif font-bold text-lg">AF</span>
              </div>
              <div>
                <span className="text-xl font-black text-white font-serif tracking-tight">AKAND</span>
                <span className="text-xl font-light text-gray-400 tracking-tight ml-1">Furniture</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              {BRAND_INFO.slogan}. Solve real sector problems across offices, garment factories, medical wards, modular kitchens, senior citizens, and student dorms with durability and smart design.
            </p>
            <div className="pt-2 text-xs text-gray-400 space-y-2">
              <p className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 text-[#D04A26] flex-shrink-0 mt-0.5" />
                <span>{BRAND_INFO.corporateOffice}</span>
              </p>
              <p className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-[#D04A26] flex-shrink-0" />
                <span>Hotline: {BRAND_INFO.hotline} / WhatsApp: {BRAND_INFO.whatsapp}</span>
              </p>
              <p className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-[#D04A26] flex-shrink-0" />
                <span>{BRAND_INFO.email}</span>
              </p>
            </div>
          </div>

          {/* Solution Categories */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Sector Categories
            </h3>
            <ul className="space-y-2 text-xs">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onNavigate('catalog', { categoryId: cat.id })}
                    className="hover:text-white transition-colors text-left flex items-center"
                  >
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Problem Packages */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Problem Packages
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('packages')} className="hover:text-white transition-colors">
                  Student & Dorm Combo Set
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')} className="hover:text-white transition-colors">
                  Newly Married Couple Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')} className="hover:text-white transition-colors">
                  Startup & Office Launch
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')} className="hover:text-white transition-colors">
                  Senior Citizen & Namaz Chair
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')} className="hover:text-white transition-colors">
                  Doctor Chamber Setup
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('packages')} className="hover:text-white transition-colors">
                  Restaurant & Cafe Package
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Interior */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 border-b border-gray-800 pb-2">
              Company & Services
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors flex items-center">
                  <span>Why Akand (Vision Report)</span>
                  <ArrowUpRight className="w-3 h-3 ml-1 text-[#D04A26]" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('interior')} className="hover:text-white transition-colors">
                  WPC & Interior Solutions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('showrooms')} className="hover:text-white transition-colors">
                  Showroom Locations & Maps
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('problem-solver')} className="hover:text-white transition-colors">
                  Problem Finder Tool
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('quote-cart')} className="hover:text-white transition-colors">
                  Request Custom Quote
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-gray-800 text-xs text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Akand Furniture Ltd. All rights reserved. Durability. Smart Design. Innovation.</p>
          <div className="flex space-x-6 text-gray-400">
            <span className="hover:text-gray-200 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-200 cursor-pointer">Terms of Warranty</span>
            <span className="hover:text-gray-200 cursor-pointer">Factory Standards</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
