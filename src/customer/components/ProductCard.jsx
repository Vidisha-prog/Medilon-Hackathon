import React from 'react';
import { ShoppingCart } from 'lucide-react';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow fade-in">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="font-semibold text-textColor">{product.name}</h3>
          <p className="text-sm text-gray-500">{product.category}</p>
        </div>
        <span className="text-primary font-bold text-lg">₹{product.price}</span>
      </div>
      
      <div className="flex items-center justify-between mt-3">
        <span className="text-green-600 text-sm font-medium">✓ In Stock</span>
        <div className="flex gap-2">
          <button
            onClick={() => onAddToCart(product)}
            className="flex items-center gap-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-green-600 transition-all hover:scale-105"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={16} />
            <span className="text-sm">Add</span>
          </button>
          <button
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            aria-label={`View ${product.name} details`}
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
}