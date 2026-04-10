import React from 'react';
import { fetchPosts, filterPosts } from '@/lib/api';
import NewsCard from '@/component/shared/NewsCard';
import Sidebar from '@/component/shared/Sidebar';
import Pagination from '@/component/shared/Pagination';
import SearchBar from '@/component/shared/SearchBar';
import BlogHero from '@/component/shared/BlogHero';
import SortDropdown from '@/component/shared/SortDropdown';
import { CATEGORIES } from '@/data/mockData';
import Link from 'next/link';

interface BlogPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const metadata = {
  title: 'Blog — Latest Technical Articles',
  description: 'Explore our latest articles on technology, programming, and dev culture.',
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const search = typeof params.search === 'string' ? params.search : '';
  const category = typeof params.category === 'string' ? params.category : '';
  const sort = typeof params.sort === 'string' ? params.sort : 'newest';
  const page = typeof params.page === 'string' ? parseInt(params.page) : 1;
  const limit = 6;

  const allPosts = await fetchPosts();
  const filteredPosts = filterPosts(allPosts, search, category, sort);
  
  const totalPages = Math.ceil(filteredPosts.length / limit);
  const paginatedPosts = filteredPosts.slice((page - 1) * limit, page * limit);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <BlogHero />

      {/* Header section with Search and Tabs */}
      <div className="mb-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-black mb-1">Journal Index</h2>
            <p className="text-sm text-muted-foreground font-medium">
              Showing {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''} 
              {search && ` for "${search}"`}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            <div className="w-full sm:w-64">
              <SearchBar placeholder="Search journal..." />
            </div>
            <SortDropdown />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 pb-6 mb-8">
          <Link
            href="/blog"
            className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all border ${
              !category 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100 dark:shadow-none' 
                : 'bg-card border-border text-muted-foreground hover:bg-muted hover:border-muted'
            }`}
          >
            Everything
          </Link>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/blog?category=${cat.slug}${search ? `&search=${search}` : ''}${sort !== 'newest' ? `&sort=${sort}` : ''}`}
              className={`px-6 py-2.5 rounded-2xl text-sm font-bold transition-all border ${
                category === cat.slug 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100' 
                  : 'bg-card border-border text-muted-foreground hover:bg-muted hover:border-muted'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="flex-1">
          {paginatedPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {paginatedPosts.map((post) => (
                <NewsCard key={post.id} item={post} />
              ))}
            </div>
          ) : (
            <div className="bg-muted/50 rounded-[2.5rem] p-20 text-center border-2 border-dashed border-border">
              <h3 className="text-2xl font-bold mb-2">No results found</h3>
              <p className="text-muted-foreground mb-10 max-w-xs mx-auto">We couldn't find any articles matching your current filters. Try different keywords or categories.</p>
              <Link href="/blog" className="px-10 py-4 rounded-2xl gradient-brand text-white font-black shadow-xl shadow-indigo-100 dark:shadow-none hover:scale-105 transition-all inline-block text-sm uppercase tracking-widest">
                Reset All Filters
              </Link>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-20">
              <Pagination 
                currentPage={page} 
                totalPages={totalPages} 
              />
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
