import React from "react";
import { ChevronDown } from "lucide-react";

export default function HeaderB() {
  return (
    <div className="w-full bg-gray-200 border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center gap-8 h-11 text-sm font-medium text-gray-700">
          <NavItem label="Medicine" />
          <NavItem label="Healthcare" dropdown />
          <NavItem label="Lab Tests" dropdown />
          <NavItem label="PLUS" />
        </nav>
      </div>
    </div>
  );
}

function NavItem({ label, dropdown = false }) {
  return (
    <button
      className="relative flex items-center gap-1 px-2 py-1 hover:text-gray-900 transition-colors group"
    >
      <span>{label}</span>
      {dropdown && <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />}
    </button>
  );
}