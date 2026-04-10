import React from 'react';
import { BlogListSkeleton } from '@/component/shared/LoadingSpinner';

export default function BlogLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12 animate-pulse">
        <div className="h-12 bg-muted rounded-2xl w-48 mb-4" />
        <div className="h-4 bg-muted rounded-xl w-32 mb-8" />
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-10 bg-muted rounded-full w-24" />
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <BlogListSkeleton />
        </div>
        <div className="lg:w-80 shrink-0 space-y-8">
          <div className="bg-card border border-border rounded-[2rem] p-8 h-[400px] animate-pulse" />
          <div className="bg-card border border-border rounded-[2rem] p-8 h-[300px] animate-pulse" />
        </div>
      </div>
    </div>
  );
}
