import React, { useRef, useEffect } from 'react';
import { ShoppingCart, User, Menu, Search, ChevronDown } from 'lucide-react';

export default function Header({ 
  cartCount, 
  searchQuery, 
  setSearchQuery, 
  selectedCategory, 
  setSelectedCategory,
  showCategoryDropdown,
  setShowCategoryDropdown,
  categories,
  onSearch 
}) {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowCategoryDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setShowCategoryDropdown]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-10 h-10 bg-transparent rounded-lg flex items-center justify-center">
              <span className="text-2xl">💊</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 hidden sm:block">MediCare</h1>
          </div>

          {/* Search Bar with Category */}
          <div className="flex-1 max-w-2xl flex gap-2">
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}
                className="h-11 px-4 bg-white text-gray-700 rounded-lg border border-gray-300 flex items-center gap-2 hover:bg-gray-50 transition-colors whitespace-nowrap text-sm font-medium"
                aria-label="Select category"
              >
                <span className="hidden md:inline">{selectedCategory}</span>
                <span className="md:hidden">Category</span>
                <ChevronDown size={16} />
              </button>

              {showCategoryDropdown && (
                <div className="absolute top-12 left-0 bg-white rounded-lg shadow-xl border border-gray-200 z-50 min-w-[200px] py-2 animate-fadeIn">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setShowCategoryDropdown(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-100 transition-colors ${
                        selectedCategory === category ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search for medicines, health products..."
                className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Search medicines"
              />
              <button
                onClick={onSearch}
                className="px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all hover:scale-105 flex items-center justify-center"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <button className="relative hover:scale-110 transition-transform text-gray-700" aria-label="Shopping cart">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="hover:scale-110 transition-transform hidden sm:block text-gray-700" aria-label="User profile">
              <User size={24} />
            </button>
            <button className="hover:scale-110 transition-transform text-gray-700" aria-label="Menu">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}