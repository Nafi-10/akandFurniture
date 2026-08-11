import React from 'react';
import { Star, Shield, Plus, Check, Info } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onAddQuote: (product: Product) => void;
  isInQuote?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelect,
  onAddQuote,
  isInQuote = false
}) => {
  return (
    <div className="bg-white rounded-xl border border-[#E5E0D8] overflow-hidden hover:shadow-lg transition-all flex flex-col group h-full">
      
      {/* Card Image Box */}
      <div className="relative aspect-4/3 bg-gray-100 overflow-hidden cursor-pointer" onClick={() => onSelect(product)}>
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        
        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 items-start">
          {product.isPopular && (
            <span className="bg-[#D04A26] text-white text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
              Top Choice
            </span>
          )}
          <span className="bg-[#2D2926]/90 text-white text-[10px] font-medium px-2 py-0.5 rounded-sm">
            {product.sectorTarget}
          </span>
        </div>

        {/* Warranty Badge */}
        <div className="absolute bottom-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-gray-800 text-[10px] font-semibold px-2 py-1 rounded-md flex items-center shadow-xs">
          <Shield className="w-3 h-3 mr-1 text-[#D04A26]" />
          <span>{product.warrantyYears} Yr Warranty</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 justify-between">
        <div>
          {/* Rating & Review */}
          <div className="flex items-center space-x-1 text-xs text-amber-500 mb-1">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-semibold text-gray-800">{product.rating}</span>
            <span className="text-gray-400">({product.reviewCount} reviews)</span>
          </div>

          <h3 
            onClick={() => onSelect(product)} 
            className="text-base font-bold text-gray-900 group-hover:text-[#D04A26] transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          {product.tagline && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
              {product.tagline}
            </p>
          )}

          {/* Problem Solved Callout */}
          <div className="mt-3 p-2 bg-[#F9F8F6] rounded-lg border border-[#E5E0D8]/60 text-[11px] text-gray-700">
            <span className="font-bold text-[#D04A26] block text-[10px] uppercase tracking-wider mb-0.5">
              Problem Solved
            </span>
            <p className="line-clamp-2 leading-tight">{product.problemSolved}</p>
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-4 mt-3 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block">Estimated Price</span>
            <span className="text-lg font-black text-gray-900">
              ৳ {product.priceBDT.toLocaleString()}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSelect(product)}
              className="p-2 text-gray-600 hover:text-[#D04A26] bg-gray-100 hover:bg-[#F4EFEA] rounded-lg transition-colors cursor-pointer"
              title="View Product Specs"
            >
              <Info className="w-4 h-4" />
            </button>

            <button
              onClick={() => onAddQuote(product)}
              className={`inline-flex items-center px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                isInQuote
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#D04A26] hover:bg-[#B03A1A] text-white shadow-2xs'
              }`}
            >
              {isInQuote ? (
                <>
                  <Check className="w-3.5 h-3.5 mr-1" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5 mr-1" />
                  Add Quote
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
