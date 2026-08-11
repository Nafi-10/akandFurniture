import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, Check, Shield, Grid, List, X, Info } from 'lucide-react';
import { PageId, Product, Category } from '../types';
import { CATEGORIES, PRODUCTS } from '../data/categoriesData';
import { ProductCard } from '../components/ProductCard';
import { Breadcrumb } from '../components/Breadcrumb';

interface CatalogPageProps {
  onNavigate: (page: PageId, extraData?: any) => void;
  onSelectProduct: (product: Product) => void;
  onAddQuoteProduct: (product: Product) => void;
  quoteProductIds?: string[];
  initialCategoryFilter?: string;
  initialSearchQuery?: string;
  previousPage?: PageId;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  onNavigate,
  onSelectProduct,
  onAddQuoteProduct,
  quoteProductIds = [],
  initialCategoryFilter = 'all',
  initialSearchQuery = '',
  previousPage = 'home'
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(initialCategoryFilter);
  const [selectedSubcategoryId, setSelectedSubcategoryId] = useState<string>('all');
  const [selectedSector, setSelectedSector] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [maxPrice, setMaxPrice] = useState<number>(200000);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');

  const selectedCategory = useMemo(() => {
    return CATEGORIES.find(c => c.id === selectedCategoryId);
  }, [selectedCategoryId]);

  const availableSubcategories = useMemo(() => {
    if (!selectedCategory) return [];
    return selectedCategory.subcategories || [];
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(product => {
      // Category filter
      if (selectedCategoryId !== 'all' && product.categoryId !== selectedCategoryId) {
        return false;
      }
      // Subcategory filter
      if (selectedSubcategoryId !== 'all' && product.subcategoryId !== selectedSubcategoryId) {
        return false;
      }
      // Sector filter
      if (selectedSector !== 'all' && !(product.sectorTarget || '').toLowerCase().includes(selectedSector.toLowerCase())) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = (product.name || '').toLowerCase().includes(q);
        const matchDesc = (product.description || '').toLowerCase().includes(q);
        const matchProblem = (product.problemSolved || '').toLowerCase().includes(q);
        const matchMaterial = (product.material || '').toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchProblem && !matchMaterial) return false;
      }
      // Price filter
      if (product.priceBDT > maxPrice) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceBDT - b.priceBDT;
      if (sortBy === 'price-desc') return b.priceBDT - a.priceBDT;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [selectedCategoryId, selectedSubcategoryId, selectedSector, searchQuery, maxPrice, sortBy]);

  const sectors = ['all', 'Offices', 'Garment Factories', 'Healthcare', 'Homes', 'Kids', 'Senior Citizens'];

  return (
    <div className="space-y-6 pb-16">
      
      {/* Breadcrumb Navigation */}
      <Breadcrumb
        currentPage="catalog"
        pageTitle={selectedCategory ? selectedCategory.name : 'All Categories Catalog'}
        onNavigate={onNavigate}
        previousPage="home"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-gray-200 pb-6">
          <div>
            <span className="text-xs font-bold text-[#D04A26] uppercase tracking-widest block mb-1">
              Akand Furniture Catalog
            </span>
            <h1 className="text-3xl font-black text-gray-900 font-serif">
              {selectedCategory ? selectedCategory.name : 'Explore All Furniture Solutions'}
            </h1>
            <p className="text-xs text-gray-600 mt-1 max-w-2xl">
              {selectedCategory 
                ? selectedCategory.shortDesc 
                : 'Filter through ergonomic office chairs, industrial garment racks, ICU medical beds, modular kitchen units, and Namaz prayer chairs.'}
            </p>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="text-gray-500 font-medium">Sort By:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-white border border-[#E5E0D8] rounded-lg px-3 py-2 text-gray-800 font-semibold focus:outline-hidden focus:border-[#D04A26]"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills Header Bar */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => {
              setSelectedCategoryId('all');
              setSelectedSubcategoryId('all');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategoryId === 'all'
                ? 'bg-[#2D2926] text-white shadow-xs'
                : 'bg-[#F4EFEA] text-gray-700 hover:bg-[#EAE2D8]'
            }`}
          >
            All Categories ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategoryId(cat.id);
                setSelectedSubcategoryId('all');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategoryId === cat.id
                  ? 'bg-[#D04A26] text-white shadow-xs'
                  : 'bg-[#F4EFEA] text-gray-700 hover:bg-[#EAE2D8]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Subcategories Pills if a Category is selected */}
        {selectedCategory && availableSubcategories.length > 0 && (
          <div className="p-4 bg-[#F9F8F6] rounded-2xl border border-[#E5E0D8] space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#D04A26] block">
              Filter Subcategories for {selectedCategory.name}
            </span>
            <div className="flex flex-wrap gap-2 text-xs">
              <button
                onClick={() => setSelectedSubcategoryId('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                  selectedSubcategoryId === 'all'
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                }`}
              >
                All Subcategories
              </button>
              {availableSubcategories.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedSubcategoryId(sub.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
                    selectedSubcategoryId === sub.id
                      ? 'bg-[#D04A26] text-white'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Main Catalog Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filter Panel */}
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-[#E5E0D8] space-y-6 shadow-2xs">
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center space-x-2 font-bold text-gray-900 text-sm">
                  <SlidersHorizontal className="w-4 h-4 text-[#D04A26]" />
                  <span>Refine Search</span>
                </div>
                {(selectedCategoryId !== 'all' || searchQuery || selectedSector !== 'all') && (
                  <button
                    onClick={() => {
                      setSelectedCategoryId('all');
                      setSelectedSubcategoryId('all');
                      setSelectedSector('all');
                      setSearchQuery('');
                      setMaxPrice(200000);
                    }}
                    className="text-xs text-[#D04A26] font-semibold hover:underline"
                  >
                    Reset All
                  </button>
                )}
              </div>

              {/* Keyword Search Input */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1.5">
                  Search Keywords
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Mesh, Namaz, WPC, ICU"
                    className="w-full bg-[#F9F8F6] text-xs rounded-lg pl-8 pr-3 py-2 border border-[#E5E0D8] focus:outline-hidden focus:border-[#D04A26]"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-2.5" />
                </div>
              </div>

              {/* Target Sector */}
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-2">
                  Target Sector
                </label>
                <div className="space-y-1 text-xs">
                  {sectors.map((sec) => (
                    <button
                      key={sec}
                      onClick={() => setSelectedSector(sec)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg font-medium transition-colors ${
                        selectedSector === sec
                          ? 'bg-[#D04A26]/10 text-[#D04A26] font-bold'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {sec === 'all' ? 'All Sectors' : sec}
                    </button>
                  ))}
                </div>
              </div>

              {/* Maximum Price Slider */}
              <div>
                <div className="flex justify-between items-center text-xs font-bold text-gray-700 mb-2">
                  <span>Max Budget (BDT)</span>
                  <span className="text-[#D04A26]">৳ {maxPrice.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="200000"
                  step="5000"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#D04A26]"
                />
              </div>

              {/* Warranty Banner */}
              <div className="p-3 bg-[#F4EFEA] rounded-xl border border-[#E5E0D8] text-xs space-y-1">
                <span className="font-bold text-[#D04A26] flex items-center">
                  <Shield className="w-3.5 h-3.5 mr-1" />
                  Akand Quality Shield
                </span>
                <p className="text-gray-600 text-[11px]">
                  All items tested for high humidity, heavy commercial load, and ergonomic standard posture compliance.
                </p>
              </div>

            </div>
          </div>

          {/* Product Grid Area */}
          <div className="lg:col-span-3 space-y-6">
            
            <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
              <span>Showing <strong>{filteredProducts.length}</strong> items found</span>
              {searchQuery && (
                <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                  Matching "{searchQuery}"
                </span>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E5E0D8] p-12 text-center space-y-4">
                <Info className="w-10 h-10 text-gray-400 mx-auto" />
                <h3 className="text-lg font-bold text-gray-900">No Furniture Products Found</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto">
                  Try clearing your search keyword, increasing your price limit, or browsing through our combo packages.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategoryId('all');
                    setSelectedSubcategoryId('all');
                    setSearchQuery('');
                    setMaxPrice(200000);
                  }}
                  className="px-4 py-2 bg-[#D04A26] text-white text-xs font-bold rounded-lg"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod) => (
                  <ProductCard
                    key={prod.id}
                    product={prod}
                    onSelect={onSelectProduct}
                    onAddQuote={onAddQuoteProduct}
                    isInQuote={(quoteProductIds || []).includes(prod.id)}
                  />
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
