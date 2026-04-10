import React from 'react';
import Link from 'next/link';
import { Mail, BookOpen, ArrowUpRight } from 'lucide-react';
import { FaTwitter, FaGithub, FaLinkedin } from 'react-icons/fa6';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl gradient-brand flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <BookOpen size={20} className="text-white" />
              </div>
              <span className="text-2xl font-black gradient-text">RifatBlog</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              A modern blog dedicated to the craft of software engineering. High-quality tutorials, 
              industry insights, and deep technical dives.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <FaTwitter size={18} />, href: '#', label: 'Twitter' },
                { icon: <FaGithub size={18} />, href: '#', label: 'GitHub' },
                { icon: <FaLinkedin size={18} />, href: '#', label: 'LinkedIn' },
              ].map((s, i) => (
                <a 
                  key={i} 
                  href={s.href} 
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Navigation</h3>
            <ul className="space-y-4">
              {[
                { label: 'Home', href: '/' },
                { label: 'Blog Feed', href: '/blog' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Topics</h3>
            <ul className="space-y-4">
              {[
                { label: 'Technology', href: '/category/technology' },
                { label: 'Programming', href: '/category/programming' },
                { label: 'AI & Machine Learning', href: '/category/ai-ml' },
                { label: 'Web Development', href: '/category/web-dev' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors flex items-center justify-between group">
                    {link.label}
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-all font-bold" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground">Weekly Updates</h3>
            <p className="text-sm text-muted-foreground">
              Subscribe to get the latest articles delivered to your inbox.
            </p>
            <form className="space-y-3">
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="w-full pl-11 pr-4 py-3 rounded-2xl bg-muted border border-transparent focus:border-indigo-500 focus:bg-background outline-none transition-all text-sm"
                />
              </div>
              <button className="w-full py-3 rounded-2xl gradient-brand text-white text-sm font-bold shadow-lg shadow-indigo-100 dark:shadow-none hover:opacity-90 transition-all">
                Join 5,000+ Readers
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
          <p>© {currentYear} RifatSoft Research . All Rights Reserved</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;