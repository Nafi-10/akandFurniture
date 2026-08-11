import React, { useState, useEffect } from 'react';
import { PageId, Product, ComboPackage, InteriorSolutionItem, QuoteCartItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { ProblemSolverPage } from './pages/ProblemSolverPage';
import { InteriorPage } from './pages/InteriorPage';
import { AboutPage } from './pages/AboutPage';
import { ShowroomsPage } from './pages/ShowroomsPage';
import { QuoteCartPage } from './pages/QuoteCartPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [historyStack, setHistoryStack] = useState<PageId[]>([]);
  
  // Selected detail entities
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<ComboPackage | null>(null);
  const [catalogCategoryFilter, setCatalogCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart state
  const [quoteItems, setQuoteItems] = useState<QuoteCartItem[]>(() => {
    try {
      const saved = localStorage.getItem('akand_quote_items');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
      return [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('akand_quote_items', JSON.stringify(quoteItems));
    } catch (e) {
      console.error(e);
    }
  }, [quoteItems]);

  // Scroll to top on page navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Navigation handler with history stack tracking
  const navigateTo = (newPage: PageId, extraData?: any) => {
    if (newPage !== currentPage) {
      setHistoryStack(prev => [...prev, currentPage]);
    }

    if (extraData) {
      if (extraData.product) setSelectedProduct(extraData.product);
      if (extraData.package) setSelectedPackage(extraData.package);
      if (extraData.category) setCatalogCategoryFilter(extraData.category);
      if (extraData.categoryFilter) setCatalogCategoryFilter(extraData.categoryFilter);
      if (extraData.search !== undefined) setSearchQuery(extraData.search);
    }

    setCurrentPage(newPage);
  };

  // Back navigation handler
  const navigateBack = () => {
    if (historyStack.length > 0) {
      const prev = historyStack[historyStack.length - 1];
      setHistoryStack(historyStack.slice(0, -1));
      setCurrentPage(prev);
    } else {
      setCurrentPage('home');
    }
  };

  // Add Product to Quote Cart
  const handleAddQuoteProduct = (product: Product, quantity: number = 1) => {
    setQuoteItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.name,
          type: 'product',
          unitPriceBDT: product.priceBDT,
          quantity,
          image: product.images[0],
          subInfo: `ID: ${product.id} | Warranty: ${product.warrantyYears} Years`
        }
      ];
    });
  };

  // Add Combo Package to Quote Cart
  const handleAddQuotePackage = (pkg: ComboPackage, tierName: string, quantity: number = 1) => {
    const tier = pkg.tiers.find(t => t.tierName.toLowerCase() === tierName.toLowerCase()) || pkg.tiers[0];
    const itemId = `${pkg.id}-${tier.tierName.toLowerCase()}`;

    setQuoteItems(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item => item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [
        ...prev,
        {
          id: itemId,
          title: `${pkg.title} (${tier.tierName} Tier)`,
          type: 'package',
          unitPriceBDT: tier.priceBDT,
          quantity,
          image: pkg.image,
          subInfo: `${tier.items.length} Included Coordinated Items`
        }
      ];
    });
  };

  // Add Interior Solution to Quote Cart
  const handleAddQuoteInterior = (interiorItem: InteriorSolutionItem, sqFt: number) => {
    const itemId = `${interiorItem.id}-${sqFt}sqft`;
    const totalPrice = sqFt * interiorItem.pricePerSqFtBDT;

    setQuoteItems(prev => {
      const existing = prev.find(item => item.id === itemId);
      if (existing) {
        return prev.map(item => item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [
        ...prev,
        {
          id: itemId,
          title: `${interiorItem.title} (${sqFt} Sq. Ft.)`,
          type: 'interior',
          unitPriceBDT: totalPrice,
          quantity: 1,
          image: interiorItem.image,
          subInfo: `@ ৳${interiorItem.pricePerSqFtBDT}/sq.ft.`
        }
      ];
    });
  };

  // Cart operations
  const handleUpdateQuantity = (id: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
    } else {
      setQuoteItems(prev => prev.map(i => i.id === id ? { ...i, quantity: newQty } : i));
    }
  };

  const handleRemoveItem = (id: string) => {
    setQuoteItems(prev => prev.filter(i => i.id !== id));
  };

  const handleClearCart = () => {
    setQuoteItems([]);
  };

  // Detailed select handlers
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    navigateTo('product-detail', { product });
  };

  const handleSelectPackage = (pkg: ComboPackage, tierName?: string) => {
    setSelectedPackage(pkg);
    navigateTo('package-detail', { package: pkg });
  };

  const previousPage = historyStack.length > 0 ? historyStack[historyStack.length - 1] : 'home';

  return (
    <div className="min-h-screen bg-[#F4EFEA] text-gray-900 font-sans flex flex-col justify-between selection:bg-[#D04A26] selection:text-white">
      
      {/* Fixed Top Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        quoteCartItems={quoteItems}
        cartCount={(quoteItems || []).reduce((sum, item) => sum + (item?.quantity || 0), 0)}
        onOpenQuoteDrawer={() => navigateTo('quote-cart')}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Content Area */}
      <main className="flex-1 pt-20">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onSelectPackage={handleSelectPackage}
            onAddQuoteProduct={handleAddQuoteProduct}
            onAddQuotePackage={handleAddQuotePackage}
            quoteProductIds={quoteItems.map(i => i.id)}
          />
        )}

        {currentPage === 'catalog' && (
          <CatalogPage
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onAddQuoteProduct={handleAddQuoteProduct}
            quoteProductIds={quoteItems.map(i => i.id)}
            initialCategoryFilter={catalogCategoryFilter}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'product-detail' && selectedProduct && (
          <ProductDetailPage
            product={selectedProduct}
            onNavigate={navigateTo}
            onAddQuoteProduct={handleAddQuoteProduct}
            onSelectProduct={handleSelectProduct}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'packages' && (
          <PackagesPage
            onNavigate={navigateTo}
            onSelectPackage={handleSelectPackage}
            onAddQuotePackage={handleAddQuotePackage}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'package-detail' && selectedPackage && (
          <PackageDetailPage
            pkg={selectedPackage}
            onNavigate={navigateTo}
            onAddQuotePackage={handleAddQuotePackage}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'problem-solver' && (
          <ProblemSolverPage
            onNavigate={navigateTo}
            onSelectProduct={handleSelectProduct}
            onAddQuoteProduct={handleAddQuoteProduct}
            onAddQuotePackage={handleAddQuotePackage}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'interior' && (
          <InteriorPage
            onNavigate={navigateTo}
            onAddQuoteInterior={handleAddQuoteInterior}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={navigateTo}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'showrooms' && (
          <ShowroomsPage
            onNavigate={navigateTo}
            previousPage={previousPage}
          />
        )}

        {currentPage === 'quote-cart' && (
          <QuoteCartPage
            quoteItems={quoteItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
            onNavigate={navigateTo}
            previousPage={previousPage}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />

    </div>
  );
}
