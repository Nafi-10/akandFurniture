import React from 'react';
import { Home, Grid, PackageCheck, ShieldAlert, FileText } from 'lucide-react';
import { PageId } from '../types';

interface MobileBottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  quoteCount: number;
  onOpenQuoteDrawer: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  onNavigate,
  quoteCount,
  onOpenQuoteDrawer
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E5E0D8] shadow-lg px-2 py-1.5 flex justify-around items-center">
      <button
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center py-1 px-3 text-[11px] font-medium transition-colors ${
          currentPage === 'home' ? 'text-[#D04A26] font-bold' : 'text-gray-600'
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span>Home</span>
      </button>

      <button
        onClick={() => onNavigate('catalog')}
        className={`flex flex-col items-center py-1 px-3 text-[11px] font-medium transition-colors ${
          currentPage === 'catalog' ? 'text-[#D04A26] font-bold' : 'text-gray-600'
        }`}
      >
        <Grid className="w-5 h-5 mb-0.5" />
        <span>Catalog</span>
      </button>

      <button
        onClick={() => onNavigate('packages')}
        className={`flex flex-col items-center py-1 px-3 text-[11px] font-medium transition-colors ${
          currentPage === 'packages' ? 'text-[#D04A26] font-bold' : 'text-gray-600'
        }`}
      >
        <PackageCheck className="w-5 h-5 mb-0.5" />
        <span>Packages</span>
      </button>

      <button
        onClick={() => onNavigate('problem-solver')}
        className={`flex flex-col items-center py-1 px-3 text-[11px] font-medium transition-colors ${
          currentPage === 'problem-solver' ? 'text-[#D04A26] font-bold' : 'text-gray-600'
        }`}
      >
        <ShieldAlert className="w-5 h-5 mb-0.5" />
        <span>Finder</span>
      </button>

      <button
        onClick={onOpenQuoteDrawer}
        className="flex flex-col items-center py-1 px-3 text-[11px] font-medium text-gray-600 relative"
      >
        <div className="relative">
          <FileText className="w-5 h-5 mb-0.5 text-[#D04A26]" />
          {quoteCount > 0 && (
            <span className="absolute -top-1.5 -right-2 bg-[#D04A26] text-white font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
              {quoteCount}
            </span>
          )}
        </div>
        <span className="text-[#D04A26] font-bold">Quote</span>
      </button>
    </div>
  );
};
