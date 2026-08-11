import React from 'react';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';
import { PageId } from '../types';

interface BreadcrumbProps {
  currentPage: PageId;
  pageTitle: string;
  categoryName?: string;
  onNavigate: (page: PageId, extraData?: any) => void;
  previousPage?: PageId;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  currentPage,
  pageTitle,
  categoryName,
  onNavigate,
  previousPage = 'home'
}) => {
  if (currentPage === 'home') return null;

  return (
    <div className="bg-[#F3F0EC] border-b border-[#E5E0D8] py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center space-x-2 text-sm text-gray-600 overflow-x-auto whitespace-nowrap">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center hover:text-[#D04A26] transition-colors font-medium"
          >
            <Home className="w-4 h-4 mr-1 text-gray-500" />
            <span>Home</span>
          </button>

          {categoryName && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
              <button 
                onClick={() => onNavigate('catalog')}
                className="hover:text-[#D04A26] transition-colors"
              >
                {categoryName}
              </button>
            </>
          )}

          <ChevronRight className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          <span className="font-semibold text-gray-900 truncate max-w-[200px] sm:max-w-xs">{pageTitle}</span>
        </div>

        {/* Back Button */}
        <button
          onClick={() => onNavigate(previousPage)}
          className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-[#D04A26] hover:text-[#B03A1A] bg-white border border-[#D04A26]/30 hover:border-[#D04A26] px-3 py-1.5 rounded-md shadow-xs transition-all cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
          Back to Previous Page
        </button>
      </div>
    </div>
  );
};
