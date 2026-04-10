import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIES } from '@/data/mockData';
import { fetchPosts } from '@/lib/api';
import CategoryBadge from './CategoryBadge';

const Sidebar = async () => {
  const allPosts = await fetchPosts();
  const recentPosts = allPosts.slice(0, 5);

  // Group categories and count posts
  const categoryCounts = allPosts.reduce((acc, post) => {
    const slug = post.categorySlug || 'uncategorized';
    acc[slug] = (acc[slug] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <aside className="space-y-8">
      {/* Categories Panel */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4">Categories</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="flex items-center justify-between group p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${cat.color.split(' ')[1]}`} />
                <span className="text-sm font-medium text-foreground/80 group-hover:text-foreground">
                  {cat.name}
                </span>
              </div>
              <span className="text-xs text-muted-foreground bg-muted group-hover:bg-background px-2 py-0.5 rounded-full transition-colors">
                {categoryCounts[cat.slug] || 0}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Posts Panel */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-bold mb-4">Recent Posts</h3>
        <div className="space-y-5">
          {recentPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`} className="flex gap-3 group">
              <div className="relative w-16 h-16 shrink-0 rounded-lg overflow-hidden">
                <Image
                  src={post.coverImage || ''}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col justify-center gap-1">
                <h4 className="text-sm font-bold leading-tight line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {post.title}
                </h4>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  {post.publishedAt}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Newsletter / CTA */}
      <div className="gradient-brand rounded-2xl p-6 text-white text-center">
        <h3 className="text-lg font-bold mb-2">Join the Community</h3>
        <p className="text-xs text-indigo-100 mb-4">
          Get weekly updates on the latest tech trends and development tips.
        </p>
        <div className="space-y-2">
          <input
            type="email"
            placeholder="your@email.com"
            className="w-full px-4 py-2 rounded-xl bg-white/10 border border-white/20 placeholder:text-indigo-200 text-sm outline-none focus:ring-2 focus:ring-white/50 transition-all"
          />
          <button className="w-full py-2 bg-white text-indigo-600 font-bold rounded-xl text-sm hover:bg-indigo-50 transition-colors shadow-lg">
            Subscribe
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
