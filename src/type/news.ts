export interface Author {
  id: number;
  name: string;
  avatar: string;
  bio: string;
  role: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  color: string;
  count?: number;
}

export interface News {
  id: number;
  userId: number;
  title: string;
  body: string;
  // Enriched fields (from mockData)
  category?: string;
  categorySlug?: string;
  categoryColor?: string;
  coverImage?: string;
  author?: Author;
  readTime?: number;
  publishedAt?: string;
  tags?: string[];
  featured?: boolean;
}

export interface NewscardProps {
  item: News;
  variant?: 'default' | 'featured' | 'compact';
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}