import React from 'react';
import Banner from "@/component/shared/Banner";
import NewsCard from "@/component/shared/NewsCard";
import { fetchPosts } from "@/lib/api";
import { ArrowRight, Sparkles, TrendingUp, Zap } from "lucide-react";
import Link from "next/link";

export default async function HomePage() {
  const allPosts = await fetchPosts();
  
  // Get featured posts (using the mock enrichment logic)
  const featuredPosts = allPosts.filter(p => p.featured).slice(0, 3);
  const latestPosts = allPosts.filter(p => !p.featured).slice(0, 6);

  return (
    <div className="pb-20">
      <Banner />

      {/* Featured Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 flex items-center justify-center text-indigo-600">
              <TrendingUp size={20} />
            </div>
            <h2 className="text-3xl font-black tracking-tight">Featured Stories</h2>
          </div>
          <Link href="/blog" className="hidden sm:flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700 transition-colors">
            View All Posts <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <div key={post.id} className="lg:first:col-span-2">
              <NewsCard 
                item={post} 
                variant={post.id === 1 ? 'featured' : 'default'} 
              />
            </div>
          ))}
        </div>
      </section>

      {/* Value Proposition Strip */}
      <section className="bg-muted py-12 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl text-indigo-600">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="font-bold">Deep Technical Insights</h3>
                <p className="text-sm text-muted-foreground">Expert analysis on modern tech stacks.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-violet-50 dark:bg-violet-900/20 rounded-2xl text-violet-600">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="font-bold">Latest Trends</h3>
                <p className="text-sm text-muted-foreground">Always up to date with AI and Web3.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sky-50 dark:bg-sky-900/20 rounded-2xl text-sky-600">
                <TrendingUp size={24} />
              </div>
              <div>
                <h3 className="font-bold">Production Ready</h3>
                <p className="text-sm text-muted-foreground">Code examples you can actually use.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Feed Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black mb-4 tracking-tight">Recent Insights</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Stay ahead of the curve with our most recently published articles 
            and tutorials from our team of engineers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {latestPosts.map((post) => (
            <NewsCard key={post.id} item={post} />
          ))}
        </div>

        <div className="text-center">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl border-2 border-indigo-600 text-indigo-600 font-bold hover:bg-indigo-600 hover:text-white transition-all group"
          >
            Explore the Blog
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gradient-brand rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">
              Ready to elevate your <br /> 
              engineering skills?
            </h2>
            <p className="text-indigo-100 mb-10 max-w-xl mx-auto text-lg">
              Join our community of over 5,000 developers receiving weekly 
              deep-dives into the latest technologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-indigo-200 outline-none focus:ring-2 focus:ring-white/50 transition-all w-full sm:w-80"
              />
              <button className="px-10 py-4 rounded-2xl bg-white text-indigo-600 font-black shadow-xl hover:bg-indigo-50 transition-all">
                Subscribe Now
              </button>
            </div>
          </div>
          
          {/* Background circles */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-[100px] -ml-40 -mb-40" />
        </div>
      </section>
    </div>
  );
}
