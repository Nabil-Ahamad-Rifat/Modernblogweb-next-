import React from 'react';

export default function GlobalLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-indigo-200 rounded-full" />
        <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <h2 className="text-xl font-bold animate-pulse">Initializing Portal...</h2>
        <p className="text-sm text-muted-foreground animate-pulse delay-75">Optimizing your experience</p>
      </div>
    </div>
  );
}
