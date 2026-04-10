import React from 'react';
import { Sparkles } from 'lucide-react';

const BlogHero = () => {
  return (
    <section className="relative rounded-[3rem] overflow-hidden gradient-brand p-12 md:p-20 text-white mb-16">
      <div className="relative z-10 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-black uppercase tracking-widest mb-8">
          <Sparkles size={14} />
          <span>The Engineering Journal</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight">
          Exploring the future of <br />
          <span className="text-indigo-200">Modern Engineering</span>
        </h1>
        
        <p className="text-lg md:text-xl text-indigo-50/80 leading-relaxed font-medium">
          Deep dives into Next.js, AI integration, and production architecture. 
          Written by builders, for builders.
        </p>
      </div>
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -mr-48 -mt-48" />
      <div className="absolute bottom-1/2 right-1/4 w-64 h-64 bg-indigo-400/20 rounded-full blur-[80px]" />
      
      <div className="absolute right-0 bottom-0 opacity-10 select-none">
        <div className="text-[20rem] font-black leading-none -mb-20 -mr-10 uppercase tracking-tighter">
          BLOG
        </div>
      </div>
    </section>
  );
};

export default BlogHero;
