import { useState, useRef, useEffect, useCallback } from 'react';
import { Search, X, ArrowRight, ShoppingCart } from 'lucide-react';
import { useSearch } from '../contexts/SearchContext';
import { useCart } from '../contexts/CartContext';
import ProductDetailModal from './ProductDetailModal';
import type { Product } from '../config';

export default function SearchBar() {
  const { searchQuery, setSearchQuery, searchResults } = useSearch();
  const { addToCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addedProductId, setAddedProductId] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset search when opening
  const openSearch = useCallback(() => {
    setIsOpen(true);
    setSearchQuery('');
  }, [setSearchQuery]);

  // Close search and reset
  const closeSearch = useCallback(() => {
    setIsOpen(false);
    setSearchQuery('');
    setAddedProductId(null);
  }, [setSearchQuery]);

  // Focus input when search opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Close search when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        closeSearch();
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, closeSearch]);

  // Handle escape key
  useEffect(() => {
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        closeSearch();
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, closeSearch]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
    closeSearch();
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1500);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const clearSearchInput = () => {
    setSearchQuery('');
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Search Button */}
      <button
        onClick={openSearch}
        className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 group"
      >
        <Search className="w-4 h-4 text-white/70 group-hover:text-neon-cyan transition-colors" />
        <span className="text-xs font-mono-custom text-white/80 group-hover:text-white transition-colors hidden sm:block">
          Search
        </span>
      </button>

      {/* Search Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[150] flex items-start justify-center pt-20 md:pt-24 px-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={closeSearch}
          />

          {/* Search Container */}
          <div
            ref={containerRef}
            className="relative w-full max-w-2xl bg-void-dark border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 p-4 border-b border-white/10">
              <Search className="w-5 h-5 text-white/50 flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search products, categories, brands..."
                className="flex-1 bg-transparent text-white text-base md:text-lg placeholder:text-white/40 focus:outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  onClick={clearSearchInput}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4 text-white/60" />
                </button>
              )}
              <button
                onClick={closeSearch}
                className="text-white/50 hover:text-white text-xs font-mono-custom flex-shrink-0 px-2"
              >
                ESC
              </button>
            </div>

            {/* Search Results */}
            <div className="max-h-[60vh] overflow-y-auto">
              {!searchQuery.trim() ? (
                // Popular Searches
                <div className="p-4">
                  <p className="text-white/40 text-sm mb-3 font-mono-custom">Popular Searches</p>
                  <div className="flex flex-wrap gap-2">
                    {['Rice', 'Panjabi', 'Saree', 'Headphones', 'Cricket', 'Baby Care', 'Power Bank', 'Sofa'].map((term) => (
                      <button
                        key={term}
                        onClick={() => setSearchQuery(term)}
                        className="px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 text-sm transition-colors border border-white/10 hover:border-neon-cyan/30"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                  
                  {/* Categories Quick Links */}
                  <p className="text-white/40 text-sm mb-3 mt-6 font-mono-custom">Browse Categories</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['Food & Grocery', 'Men\'s Fashion', 'Women\'s Fashion', 'Electronics', 'Sports', 'Kids & Baby'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSearchQuery(cat)}
                        className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 text-sm transition-colors text-left"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              ) : searchResults.length === 0 ? (
                // No Results
                <div className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                    <Search className="w-8 h-8 text-white/30" />
                  </div>
                  <p className="text-white/60 mb-1">No products found</p>
                  <p className="text-white/40 text-sm">Try searching for "rice", "panjabi", or "electronics"</p>
                </div>
              ) : (
                // Results List
                <div className="p-2">
                  <p className="text-white/40 text-sm px-2 py-2 font-mono-custom">
                    {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{searchQuery}"
                  </p>
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleProductClick(product)}
                      className="flex items-center gap-3 md:gap-4 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors group"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-14 md:w-16 md:h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate group-hover:text-neon-cyan transition-colors text-sm md:text-base">
                          {product.name}
                        </p>
                        <p className="text-white/50 text-xs md:text-sm">{product.category}</p>
                        <p className="text-neon-cyan font-bold text-sm">৳{product.price.toLocaleString()}</p>
                      </div>
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        className={`p-2 rounded-lg transition-all flex-shrink-0 ${
                          addedProductId === product.id
                            ? 'bg-green-500 text-white'
                            : 'bg-white/10 hover:bg-neon-cyan text-white hover:text-void-black'
                        }`}
                      >
                        {addedProductId === product.id ? (
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <ShoppingCart className="w-5 h-5" />
                        )}
                      </button>
                      <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-white/60 transition-colors flex-shrink-0 hidden md:block" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
