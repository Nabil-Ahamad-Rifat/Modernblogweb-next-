import { News } from '@/type/news';
import { enrichPost } from '@/data/mockData';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Fetch all posts, enriched with mock metadata
 */
export async function fetchPosts(): Promise<News[]> {
  const res = await fetch(API_URL, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Failed to fetch posts: ${res.status}`);
  const raw = await res.json();
  return raw.map(enrichPost);
}

/**
 * Fetch a single post by ID
 */
export async function fetchPostById(id: string | number): Promise<News> {
  const res = await fetch(`${API_URL}/${id}`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Post ${id} not found`);
  const raw = await res.json();
  return enrichPost(raw);
}

/**
 * Fetch posts filtered by category slug (client-side filter)
 */
export async function fetchPostsByCategory(categorySlug: string): Promise<News[]> {
  const posts = await fetchPosts();
  return posts.filter((p) => p.categorySlug === categorySlug);
}

/**
 * Client-side filter: search, category, and sort
 */
export function filterPosts(
  posts: News[], 
  search: string, 
  categorySlug: string,
  sort: string = 'newest'
): News[] {
  let filtered = posts.filter((post) => {
    const matchesSearch =
      !search ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.body.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !categorySlug || post.categorySlug === categorySlug;
    return matchesSearch && matchesCategory;
  });

  // Apply sorting
  switch (sort) {
    case 'oldest':
      return filtered.sort((a, b) => (a.id || 0) - (b.id || 0));
    case 'az':
      return filtered.sort((a, b) => a.title.localeCompare(b.title));
    case 'newest':
    default:
      return filtered.sort((a, b) => (b.id || 0) - (a.id || 0));
  }
}
