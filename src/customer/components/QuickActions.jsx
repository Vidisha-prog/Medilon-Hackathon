import React from 'react';
import { Search, Package, Phone, Grid } from 'lucide-react';

export default function QuickActions({ onAction }) {
  const actions = [
    { id: 'search', label: 'Search Medicines', icon: Search, color: 'bg-blue-500' },
    { id: 'browse', label: 'Browse Categories', icon: Grid, color: 'bg-purple-500' },
    { id: 'track', label: 'Track Order', icon: Package, color: 'bg-orange-500' },
    { id: 'contact', label: 'Contact Support', icon: Phone, color: 'bg-green-500' }
  ];

  return (
    <div className="grid grid-cols-2 gap-2 mt-2">
      {actions.map((action) => {
        const IconComponent = action.icon;
        return (
          <button
            key={action.id}
            onClick={() => onAction(action.id)}
            className={`${action.color} text-white p-3 rounded-lg hover:opacity-90 transition-all hover:scale-105 flex items-center gap-2 justify-center`}
            aria-label={action.label}
          >
            <IconComponent size={18} />
            <span className="text-sm font-medium">{action.label}</span>
          </button>
        );
      })}
    </div>
  );
}