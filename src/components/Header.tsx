import React from 'react';
import { Search } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

const CATEGORIES = ['All', 'Metal', 'Fabric', 'Plastic', 'Wood', 'Glass', 'Ceramic', 'Leather', 'Stone'];

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
}) => {
  return (
    <div className="p-6 border-b border-black bg-white sticky top-0 z-10">
      <div className="flex flex-col gap-6">
        <div className="flex gap-4 items-center">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Find the vendor"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 px-8 rounded-full border border-black text-xl placeholder:text-gray-400 focus:outline-none"
            />
          </div>
          <button className="h-14 px-10 bg-black text-white rounded-full text-xl font-medium hover:bg-gray-800 transition-colors">
            Search
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat === 'All' ? '' : cat)}
              className={`px-6 py-2 rounded-full border border-black text-sm transition-colors ${
                (activeCategory === '' && cat === 'All') || activeCategory === cat 
                  ? 'bg-black text-white' 
                  : 'bg-white text-black hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
