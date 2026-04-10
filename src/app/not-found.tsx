import React from 'react';
import Link from 'next/link';
import { Search, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-4 text-center">
      <div className="relative mb-12">
        <div className="text-[12rem] font-black leading-none gradient-text opacity-10 select-none">
          404
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-24 h-24 bg-card border-4 border-indigo-600 rounded-[2rem] flex items-center justify-center text-indigo-600 shadow-2xl animate-float">
            <Search size={40} />
          </div>
        </div>
      </div>
      
      <h1 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Lost in Cyberspace?</h1>
      <p className="max-w-md mx-auto text-muted-foreground mb-12 text-lg leading-relaxed">
        The page you're looking for was moved, removed, renamed, or might never have existed. 
        Don't worry, we'll help you get back on track.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="px-8 py-3 rounded-2xl gradient-brand text-white font-bold flex items-center gap-2 shadow-lg shadow-indigo-100 dark:shadow-none hover:opacity-90 transition-opacity"
        >
          <Home size={18} />
          Go Home
        </Link>
        <Link
          href="/blog"
          className="px-8 py-3 rounded-2xl bg-muted border border-border font-bold flex items-center gap-2 hover:bg-border transition-colors"
        >
          <ArrowLeft size={18} />
          Explore Blog
        </Link>
      </div>

      <div className="mt-20 flex flex-col items-center gap-4">
        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Try searching instead</p>
        <div className="w-full max-w-sm relative">
          <input 
            type="text" 
            placeholder="Search keywords..." 
            className="w-full pl-5 pr-12 py-3 rounded-2xl bg-muted border border-transparent focus:border-indigo-500 focus:bg-background outline-none transition-all"
          />
          <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-indigo-600">
            <Search size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
