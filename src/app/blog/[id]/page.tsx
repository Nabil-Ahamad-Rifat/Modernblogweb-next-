import React from 'react';
import { fetchPostById, fetchPosts } from '@/lib/api';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CategoryBadge from '@/component/shared/CategoryBadge';
import { Calendar, Clock, ArrowLeft, Share2, MessageCircle, Heart } from 'lucide-react';
import Sidebar from '@/component/shared/Sidebar';
import NewsCard from '@/component/shared/NewsCard';

interface BlogPostPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { id } = await params;
  try {
    const post = await fetchPostById(id);
    return {
      title: post.title,
      description: post.body.substring(0, 160),
    };
  } catch {
    return { title: 'Post Not Found' };
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { id } = await params;
  let post;
  
  try {
    post = await fetchPostById(id);
  } catch {
    notFound();
  }

  const allPosts = await fetchPosts();
  const relatedPosts = allPosts
    .filter((p) => p.categorySlug === post.categorySlug && p.id !== post.id)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back Button */}
      <Link 
        href="/blog" 
        className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-indigo-600 transition-colors mb-8"
      >
        <ArrowLeft size={16} />
        Back to blog
      </Link>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Article */}
        <div className="flex-1">
          <article className="bg-card border border-border rounded-[2.5rem] overflow-hidden shadow-xl shadow-indigo-500/5 dark:shadow-none">
            {/* Hero Image */}
            <div className="relative aspect-[21/9] w-full">
              <Image 
                src={post.coverImage || ''} 
                alt={post.title} 
                fill 
                className="object-cover"
                priority
              />
              <div className="absolute top-6 left-6">
                <CategoryBadge name={post.category || ''} color={post.categoryColor} className="scale-110 shadow-lg" />
              </div>
            </div>

            {/* Post Content */}
            <div className="p-8 md:p-12">
              <div className="flex items-center gap-6 text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                  <Calendar size={14} />
                  <span>{post.publishedAt}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} />
                  <span>{post.readTime} min read</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                {post.title}
              </h1>



              {/* Body */}
              <div className="prose prose-indigo dark:prose-invert max-w-none text-lg text-foreground/80 leading-relaxed space-y-6">
                <p className="first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:text-indigo-600">
                  {post.body}
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <h3 className="text-2xl font-bold text-foreground mt-12 mb-4">The Impact of Innovation</h3>
                <p>
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <div className="my-10 p-8 border-l-4 border-indigo-600 bg-indigo-50 dark:bg-indigo-900/10 italic text-xl font-medium rounded-r-2xl">
                  "Technology is most powerful when it empowers the individual to create something that was previously impossible."
                </div>
                <p>
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                </p>
              </div>

              {/* Footer Actions */}
              <div className="mt-16 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-rose-50 hover:text-rose-600 transition-colors font-bold text-sm">
                    <Heart size={18} />
                    <span>245</span>
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-muted hover:bg-sky-50 hover:text-sky-600 transition-colors font-bold text-sm">
                    <MessageCircle size={18} />
                    <span>12 Comments</span>
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-black uppercase text-muted-foreground">Share this article:</span>
                  <div className="flex gap-2">
                    {[1, 2, 3].map((i) => (
                      <button key={i} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                        <Share2 size={16} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-20">
              <h2 className="text-3xl font-black mb-10">You might also like</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {relatedPosts.map((p) => (
                  <NewsCard key={p.id} item={p} />
                ))}
              </div>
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
