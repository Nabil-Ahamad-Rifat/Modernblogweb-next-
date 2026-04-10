import React from 'react';
import { fetchPosts, filterPosts } from '@/lib/api';
import NewsCard from '@/component/shared/NewsCard';
import Sidebar from '@/component/shared/Sidebar';
import { CATEGORIES } from '@/data/mockData';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  return {
    title: `${category?.name || 'Category'} — RifatBlog`,
    description: `Articles centered around ${category?.name || 'topics'}.`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const allPosts = await fetchPosts();
  const categoryPosts = allPosts.filter((p) => p.categorySlug === slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Category Header */}
      <div className={`rounded-[3rem] p-12 mb-16 relative overflow-hidden ${category.color}`}>
        <div className="relative z-10">
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-sm font-bold opacity-70 hover:opacity-100 transition-opacity mb-6"
          >
            <ArrowLeft size={16} />
            Back to all posts
          </Link>
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            Category: {category.name}
          </h1>
          <p className="max-w-xl text-lg opacity-80 font-medium">
            Explore {categoryPosts.length} articles dedicated to {category.name.toLowerCase()}. 
            Stay updated with the latest trends and tutorials.
          </p>
        </div>
        
        {/* Decorative background logo or shape */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-10">
          <div className="text-[12rem] font-black uppercase tracking-tighter">
            {category.name.substring(0, 2)}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Posts Grid */}
        <div className="flex-1">
          {categoryPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {categoryPosts.map((post) => (
                <NewsCard key={post.id} item={post} />
              ))}
            </div>
          ) : (
            <div className="bg-muted rounded-3xl p-20 text-center">
              <h3 className="text-2xl font-bold">No articles yet</h3>
              <p className="text-muted-foreground">We haven't published any articles in this category yet.</p>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:w-80 shrink-0">
          <Sidebar />
        </div>
      </div>
    </div>
  );
}
