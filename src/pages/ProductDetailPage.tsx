import React, { useState } from 'react';
import { 
  Star, 
  ShieldCheck, 
  Check, 
  Plus, 
  FileText, 
  ArrowLeft, 
  Truck, 
  Ruler, 
  Box, 
  Sparkles,
  PhoneCall,
  MessageSquare
} from 'lucide-react';
import { PageId, Product } from '../types';
import { Breadcrumb } from '../components/Breadcrumb';
import { CATEGORIES } from '../data/categoriesData';

interface ProductDetailPageProps {
  product: Product;
  onNavigate: (page: PageId, extraData?: any) => void;
  onAddQuote: (product: Product) => void;
  isInQuote: boolean;
  previousPage?: PageId;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onNavigate,
  onAddQuote,
  isInQuote,
  previousPage = 'catalog'
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const category = CATEGORIES.find(c => c.id === product.categoryId);

  return (
    <div className="space-y-6 pb-20">
      
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        currentPage="product-detail"
        pageTitle={product.name}
        categoryName={category?.name}
        onNavigate={onNavigate}
        previousPage={previousPage}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Product Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-3xl border border-[#E5E0D8] p-6 lg:p-10 shadow-sm">
          
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-4/3 rounded-2xl bg-gray-100 overflow-hidden border border-[#E5E0D8] relative">
              <img
                src={product.images[selectedImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-[#D04A26] text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                {product.sectorTarget}
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedImageIndex === idx ? 'border-[#D04A26]' : 'border-gray-200'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}

            {/* Quick Trust Highlights */}
            <div className="grid grid-cols-3 gap-2 pt-4 text-center border-t border-gray-100 text-xs text-gray-600">
              <div className="p-2 bg-[#F9F8F6] rounded-xl">
                <ShieldCheck className="w-5 h-5 text-[#D04A26] mx-auto mb-1" />
                <span className="font-bold block text-gray-900">{product.warrantyYears} Year</span>
                <span>Frame Warranty</span>
              </div>
              <div className="p-2 bg-[#F9F8F6] rounded-xl">
                <Truck className="w-5 h-5 text-[#D04A26] mx-auto mb-1" />
                <span className="font-bold block text-gray-900">48-Hour</span>
                <span>Setup & Delivery</span>
              </div>
              <div className="p-2 bg-[#F9F8F6] rounded-xl">
                <Box className="w-5 h-5 text-[#D04A26] mx-auto mb-1" />
                <span className="font-bold block text-gray-900">100% Quality</span>
                <span>Inspected Frame</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Specs & Problem Solved */}
          <div className="space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Rating */}
              <div className="flex items-center space-x-2 text-xs text-amber-500">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-bold text-gray-900">{product.rating} / 5.0</span>
                <span className="text-gray-400">({product.reviewCount} customer reviews)</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 font-serif leading-snug">
                {product.name}
              </h1>

              {product.tagline && (
                <p className="text-sm font-medium text-[#D04A26]">
                  {product.tagline}
                </p>
              )}

              {/* Price Banner */}
              <div className="p-4 bg-[#F4EFEA] rounded-2xl border border-[#E5E0D8] flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 block uppercase font-bold">Official Estimated Price</span>
                  <span className="text-3xl font-black text-gray-900">
                    ৳ {product.priceBDT.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-gray-500 block mt-0.5">Includes free fitting in Dhaka & Chittagong</span>
                </div>

                <div className="text-right">
                  <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-md">
                    In Stock
                  </span>
                </div>
              </div>

              {/* PROBLEM SOLVED CALLOUT BOX (Key mandate from PDF report) */}
              <div className="p-4 bg-[#2D2926] text-white rounded-2xl space-y-2 border-l-4 border-[#D04A26]">
                <div className="flex items-center space-x-2 text-[#E56A48]">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">
                    Real Problem Solved
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  {product.problemSolved}
                </p>
              </div>

              {/* Specifications List */}
              <div className="space-y-3 pt-2 text-xs">
                {product.dimensions && (
                  <div className="flex items-center text-gray-700">
                    <Ruler className="w-4 h-4 text-[#D04A26] mr-2 flex-shrink-0" />
                    <strong className="mr-2 text-gray-900">Dimensions:</strong>
                    <span>{product.dimensions}</span>
                  </div>
                )}

                <div className="flex items-start text-gray-700">
                  <Box className="w-4 h-4 text-[#D04A26] mr-2 flex-shrink-0 mt-0.5" />
                  <strong className="mr-2 text-gray-900 flex-shrink-0">Materials & Construction:</strong>
                  <span>{product.material}</span>
                </div>
              </div>

              {/* Features List */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block">
                  Key Features & Engineering
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-800">
                  {product.features.map((feat, i) => (
                    <li key={i} className="flex items-center">
                      <Check className="w-3.5 h-3.5 text-emerald-600 mr-2 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Action Buttons */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onAddQuote(product)}
                className={`flex-1 inline-flex items-center justify-center py-3.5 px-6 rounded-xl font-bold text-sm transition-all cursor-pointer shadow-md ${
                  isInQuote
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#D04A26] hover:bg-[#B03A1A] text-white'
                }`}
              >
                {isInQuote ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Added to Quote Cart
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Add to Quote Request
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/8801711000111?text=Hello%20Akand%20Furniture,%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center py-3.5 px-6 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm rounded-xl transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                <span>WhatsApp Inquiry</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
