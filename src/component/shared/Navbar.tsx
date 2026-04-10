'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeProvider';
import { Search, Sun, Moon, Menu, X, BookOpen, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const CATEGORIES = [
  { label: 'Technology', href: '/category/technology' },
  { label: 'Programming', href: '/category/programming' },
  { label: 'AI & ML', href: '/category/ai-ml' },
  { label: 'Web Dev', href: '/category/web-dev' },
  { label: 'DevOps', href: '/category/devops' },
];

function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [catDropOpen, setCatDropOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-[#0f0f11]/90 backdrop-blur-lg shadow-md border-b border-border'
          : 'bg-white dark:bg-[#0f0f11] border-b border-border'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" id="logo-link">
            <div className="w-8 h-8 rounded-lg gradient-brand flex items-center justify-center shadow-md group-hover:shadow-indigo-300 dark:group-hover:shadow-indigo-700 transition-shadow">
              <BookOpen size={16} className="text-white" />
            </div>
            <span className="text-xl font-bold gradient-text hidden sm:block">
              RifatBlog
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                id={`nav-${link.label.toLowerCase()}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Categories dropdown */}
            <div className="relative">
              <button
                id="nav-categories"
                onClick={() => setCatDropOpen((p) => !p)}
                onBlur={() => setTimeout(() => setCatDropOpen(false), 150)}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname.startsWith('/category')
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                }`}
              >
                Categories <ChevronDown size={14} className={`transition-transform ${catDropOpen ? 'rotate-180' : ''}`} />
              </button>
              {catDropOpen && (
                <div className="absolute top-full mt-2 left-0 w-44 bg-white dark:bg-[#1a1a2e] border border-border rounded-xl shadow-xl overflow-hidden z-50">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="block px-4 py-2.5 text-sm text-foreground/80 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Search button */}
            <button
              id="search-toggle-btn"
              onClick={() => setSearchOpen((p) => !p)}
              className="p-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle search"
            >
              <Search size={18} />
            </button>

            {/* Dark mode toggle */}
            <button
              id="theme-toggle-btn"
              onClick={toggleTheme}
              className="p-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Dashboard link */}
            <Link
              href="/dashboard"
              id="nav-dashboard"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold gradient-brand text-white hover:opacity-90 transition-opacity shadow-sm"
            >
              Dashboard
            </Link>

            {/* Mobile menu toggle */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMenuOpen((p) => !p)}
              className="lg:hidden p-2 rounded-lg text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-3 pt-1 border-t border-border/50 mt-1">
            <form
              action="/blog"
              method="get"
              className="flex items-center gap-2 bg-muted rounded-xl px-4 py-2"
            >
              <Search size={16} className="text-muted-foreground shrink-0" />
              <input
                id="navbar-search-input"
                type="text"
                name="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                autoFocus
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X size={14} />
                </button>
              )}
            </form>
          </div>
        )}

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-border/50 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/20'
                    : 'text-foreground/70 hover:text-foreground hover:bg-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border/50 pt-2 mt-2">
              <p className="px-4 py-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Categories
              </p>
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="block px-4 py-2 text-sm text-foreground/70 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-muted rounded-lg transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
            <div className="border-t border-border/50 pt-2 mt-2 px-4">
              <Link
                href="/dashboard"
                className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold gradient-brand text-white"
              >
                Dashboard
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
