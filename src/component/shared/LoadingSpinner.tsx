import React from 'react';

export const LoadingSpinner = () => (
  <div className="flex justify-center items-center p-12">
    <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
  </div>
);

export const SkeletonCard = () => (
  <div className="bg-card border border-border rounded-2xl overflow-hidden animate-pulse h-full">
    <div className="aspect-[16/9] bg-muted w-full" />
    <div className="p-6 space-y-4">
      <div className="h-4 bg-muted rounded w-1/4" />
      <div className="h-6 bg-muted rounded w-full" />
      <div className="h-6 bg-muted rounded w-3/4" />
      <div className="h-20 bg-muted rounded w-full" />
      <div className="pt-5 border-t border-border flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-muted" />
          <div className="space-y-2">
            <div className="h-2 bg-muted rounded w-16" />
            <div className="h-2 bg-muted rounded w-12" />
          </div>
        </div>
        <div className="h-3 bg-muted rounded w-16" />
      </div>
    </div>
  </div>
);

export const BlogListSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);
