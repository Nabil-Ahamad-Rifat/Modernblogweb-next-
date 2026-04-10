'use client';

import React from 'react';
import { ChevronDown, ListFilter } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

const SortDropdown = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get('sort') || 'newest';

  const handleSortChange = (sort: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', sort);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="relative group">
      <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-xl border border-transparent hover:border-border transition-all cursor-pointer">
        <ListFilter size={16} className="text-muted-foreground" />
        <span className="text-sm font-bold capitalize">{currentSort}</span>
        <ChevronDown size={14} className="text-muted-foreground group-hover:rotate-180 transition-transform" />
      </div>
      
      {/* Dropdown Menu */}
      <div className="absolute top-full right-0 mt-2 w-48 bg-card border border-border rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 overflow-hidden">
        {[
          { label: 'Newest First', value: 'newest' },
          { label: 'Oldest First', value: 'oldest' },
          { label: 'Alphabetical', value: 'az' },
        ].map((option) => (
          <button
            key={option.value}
            onClick={() => handleSortChange(option.value)}
            className={`w-full text-left px-4 py-3 text-sm font-medium hover:bg-muted transition-colors ${
              currentSort === option.value ? 'text-indigo-600 bg-indigo-50 dark:bg-indigo-900/10' : ''
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SortDropdown;
