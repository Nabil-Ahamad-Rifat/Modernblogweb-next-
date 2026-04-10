'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCcw, Home } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <div className="w-24 h-24 bg-rose-100 dark:bg-rose-900/20 rounded-[2rem] flex items-center justify-center text-rose-600 mb-8 animate-bounce-slow">
        <AlertTriangle size={48} />
      </div>
      <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Something went wrong</h1>
      <p className="max-w-md mx-auto text-muted-foreground mb-10 leading-relaxed">
        We encountered an unexpected error while processing your request. 
        Our technical team has been notified.
      </p>
      
      {error.message && (
        <div className="mb-10 p-4 bg-muted rounded-xl text-xs font-mono max-w-lg overflow-x-auto">
          {error.message}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={reset}
          className="px-8 py-3 rounded-2xl gradient-brand text-white font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 dark:shadow-none hover:opacity-90 transition-opacity"
        >
          <RefreshCcw size={18} />
          Try Again
        </button>
        <Link
          href="/"
          className="px-8 py-3 rounded-2xl bg-muted border border-border font-bold flex items-center gap-2 hover:bg-border transition-colors"
        >
          <Home size={18} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
