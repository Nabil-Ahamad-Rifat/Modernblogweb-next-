import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { NewscardProps } from '@/type/news';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import CategoryBadge from './CategoryBadge';

const NewsCard: React.FC<NewscardProps> = ({ item, variant = 'default' }) => {
  if (!item) return null;

  const isFeatured = variant === 'featured';

  return (
    <div className={`group flex flex-col bg-card border border-border rounded-2xl overflow-hidden card-hover h-full ${
      isFeatured ? 'md:flex-row' : ''
    }`}>
      {/* Image Container */}
      <div className={`relative overflow-hidden ${
        isFeatured ? 'md:w-1/2 aspect-[16/10]' : 'aspect-[16/9]'
      }`}>
        <Link href={`/blog/${item.id}`}>
          <Image
            src={item.coverImage || 'https://images.pexels.com/photos/11920624/pexels-photo-11920624.jpeg'}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
        {item.category && (
          <div className="absolute top-4 left-4 z-10">
            <CategoryBadge name={item.category} color={item.categoryColor} />
          </div>
        )}
      </div>

      {/* Content Container */}
      <div className={`flex flex-col flex-1 p-5 sm:p-6 ${
        isFeatured ? 'md:w-1/2 md:justify-center' : ''
      }`}>
        {/* Meta Info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} />
            <span>{item.publishedAt || 'Recent'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={14} />
            <span>{item.readTime || 5} min read</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/blog/${item.id}`} className="group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
          <h2 className={`font-bold mb-3 leading-tight ${
            isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}>
            {item.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-muted-foreground text-sm line-clamp-3 mb-6">
          {item.body}
        </p>

        {/* Footer info: Author & Link */}
        <div className="mt-auto pt-5 border-t border-border flex items-center justify-between">
  

          <Link
            href={`/blog/${item.id}`}
            className="flex items-center gap-1 text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider group/link"
          >
            Read More
            <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;