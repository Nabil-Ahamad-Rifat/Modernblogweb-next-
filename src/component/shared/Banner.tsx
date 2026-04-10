import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play, Sparkles } from 'lucide-react';

const Banner = () => {
  return (
    <section className="relative w-full py-16 md:py-24 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-widest shadow-sm">
              <Sparkles size={14} />
              <span>Premium Tech Insights</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight text-foreground">
              Deep Dives into <br />
              <span className="gradient-text">Modern Engineering</span>
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              Explore the latest in Next.js, AI integration, and production-ready system architecture. 
              Written by senior engineers for the next generation of builders.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <Link 
                href="/blog" 
                className="px-8 py-4 rounded-2xl gradient-brand text-white font-bold flex items-center gap-2 shadow-xl shadow-indigo-200 dark:shadow-none hover:scale-105 transition-all group"
              >
                Start Reading
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/about" 
                className="px-8 py-4 rounded-2xl bg-muted border border-border text-foreground font-bold flex items-center gap-2 hover:bg-border transition-all"
              >
                <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center shadow-sm">
                  <Play size={12} className="fill-current text-indigo-600 ml-0.5" />
                </div>
                Learn More
              </Link>
            </div>


          </div>

          {/* Visual Content */}
          <div className="relative aspect-[4/3] w-full">
            <div className="absolute inset-0 gradient-brand opacity-20 blur-[120px] rounded-full" />
            <div className="relative w-full h-full rounded-[3rem] overflow-hidden border-8 border-background shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
              <Image 
                src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Tech Workspace" 
                fill 
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 text-white">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] mb-2 block text-indigo-200">Featured Article</span>
                  <h3 className="text-xl font-bold mb-4 line-clamp-2">Mastering Server Components in Next.js 16</h3>
                  <Link href="/blog/1" className="text-sm font-black flex items-center gap-2 hover:text-indigo-400 transition-colors">
                    Read Full Story <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
            
            {/* Floating UI Elements */}
            <div className="absolute -bottom-6 -left-6 bg-card border border-border p-4 rounded-2xl shadow-xl animate-bounce-slow flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <Sparkles size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black text-muted-foreground">System Status</p>
                <p className="text-sm font-bold">100% Operational</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] -mr-64 -mt-64" />
    </section>
  );
};

export default Banner;