import React from 'react';
import Image from 'next/image';
import { CATEGORIES } from '@/data/mockData';
import { BookOpen, Users, Globe, Target, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'About Us',
  description: 'Learn about RifatBlog, our mission, and the team bringing you the best developer content.',
};

const AboutPage = () => {
  const stats = [
    { label: 'Articles Published', value: '500+', icon: <BookOpen className="text-indigo-600" /> },
    { label: 'Monthly Readers', value: '100k+', icon: <Users className="text-violet-600" /> },
    { label: 'Countries Reached', value: '150+', icon: <Globe className="text-sky-600" /> },
  ];

  const values = [
    { title: 'Quality Content', description: 'We prioritize deep technical dives and verified facts.', icon: <Shield size={24} className="text-emerald-500" /> },
    { title: 'Innovation first', description: 'Always exploring the latest in AI and web development.', icon: <Zap size={24} className="text-amber-500" /> },
    { title: 'Goal Driven', description: 'Our content is designed to solve real-world problems.', icon: <Target size={24} className="text-rose-500" /> },
  ];

  return (
    <div className="pb-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-muted overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Building the Future of <br />
            <span className="gradient-text">Developer Insights</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10 leading-relaxed">
            RifatBlog is a premier destination for modern software engineers. We provide 
            actionable knowledge, in-depth tutorials, and the latest industry news.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/blog" className="px-8 py-3 rounded-full gradient-brand text-white font-bold shadow-lg hover:opacity-90 transition-opacity">
              Explore Articles
            </Link>
            <Link href="/contact" className="px-8 py-3 rounded-full bg-background border border-border font-bold hover:bg-muted transition-colors">
              Contact Team
            </Link>
          </div>
        </div>
        
        {/* Background shapes */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -ml-32 -mt-32" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl -mr-40 -mb-40" />
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-card border border-border p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-6">
              <div className="p-4 bg-muted rounded-2xl">
                {stat.icon}
              </div>
              <div>
                <p className="text-3xl font-black">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission & Vision</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Started in 2024, RifatBlog was born out of a desire to bridge the gap between 
                complex academic concept and practical implementation. We believe that top-tier 
                education should be accessible to every developer, regardless of their background.
              </p>
              <p>
                Today, our platform serves thousands of readers every month, ranging from 
                university students to senior architects at lead tech companies. We focus on 
                quality over quantity, ensuring every article provides real value.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-muted rounded-[3rem] overflow-hidden rotate-3 hover:rotate-0 transition-transform duration-500 shadow-2xl">
              <Image 
                src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Workspace" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 gradient-brand rounded-full blur-2xl opacity-50" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-muted py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Values We Strive For</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our core principles guide every piece of content we publish.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div key={i} className="bg-card border border-border p-10 rounded-3xl hover:border-indigo-500/50 transition-colors group">
                <div className="mb-6 p-3 bg-muted rounded-xl w-fit group-hover:scale-110 transition-transform">
                  {v.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">What We Write About</h2>
          <p className="text-muted-foreground">Tailored content across the entire stack.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.id} 
              href={`/category/${cat.slug}`}
              className={`p-8 rounded-3xl ${cat.color} text-center font-bold hover:scale-105 transition-transform shadow-sm`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
