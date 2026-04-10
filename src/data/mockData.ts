import { Author, Category } from '@/type/news';

export const AUTHORS: Author[] = [
  { id: 1, name: 'Alex Rivera', avatar: 'https://i.pravatar.cc/150?img=1', bio: 'Full-stack developer and tech writer.', role: 'Senior Engineer' },
  { id: 2, name: 'Jordan Lee', avatar: 'https://i.pravatar.cc/150?img=5', bio: 'AI/ML researcher and blogger.', role: 'ML Engineer' },
  { id: 3, name: 'Sam Chen', avatar: 'https://i.pravatar.cc/150?img=8', bio: 'Open-source advocate and DevOps guru.', role: 'DevOps Lead' },
  { id: 4, name: 'Maria Santos', avatar: 'https://i.pravatar.cc/150?img=9', bio: 'UI/UX designer turned developer.', role: 'Design Engineer' },
  { id: 5, name: 'Chris Patel', avatar: 'https://i.pravatar.cc/150?img=11', bio: 'Security researcher and ethical hacker.', role: 'Security Analyst' },
];

export const CATEGORIES: Category[] = [
  { id: 1, name: 'Technology', slug: 'technology', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300' },
  { id: 2, name: 'Programming', slug: 'programming', color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300' },
  { id: 3, name: 'AI & ML', slug: 'ai-ml', color: 'bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/40 dark:text-fuchsia-300' },
  { id: 4, name: 'Web Dev', slug: 'web-dev', color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300' },
  { id: 5, name: 'DevOps', slug: 'devops', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
  { id: 6, name: 'Security', slug: 'security', color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' },
  { id: 7, name: 'Design', slug: 'design', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  { id: 8, name: 'Open Source', slug: 'open-source', color: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300' },
];

// Pexels cover images that are in the allowed domain
const COVER_IMAGES = [
  'https://images.pexels.com/photos/11920624/pexels-photo-11920624.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/574069/pexels-photo-574069.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/2004161/pexels-photo-2004161.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
  'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=800',
];

const TAGS = [
  ['javascript', 'react', 'frontend'],
  ['python', 'machine-learning', 'data'],
  ['docker', 'kubernetes', 'cloud'],
  ['typescript', 'nextjs', 'fullstack'],
  ['css', 'design', 'ui'],
  ['security', 'networking', 'linux'],
  ['opensource', 'github', 'git'],
  ['api', 'rest', 'graphql'],
];

const DATES = [
  '2026-04-01', '2026-03-28', '2026-03-22', '2026-03-15',
  '2026-03-10', '2026-03-05', '2026-02-28', '2026-02-20',
];

/**
 * Enriches a raw JSONPlaceholder post with mock metadata
 */
export function enrichPost(post: { id: number; userId: number; title: string; body: string }) {
  const catIndex = (post.id - 1) % CATEGORIES.length;
  const authorIndex = (post.id - 1) % AUTHORS.length;
  const imageIndex = (post.id - 1) % COVER_IMAGES.length;
  const tagsIndex = (post.id - 1) % TAGS.length;
  const dateIndex = (post.id - 1) % DATES.length;
  const category = CATEGORIES[catIndex];

  return {
    ...post,
    category: category.name,
    categorySlug: category.slug,
    categoryColor: category.color,
    coverImage: COVER_IMAGES[imageIndex],
    author: AUTHORS[authorIndex],
    readTime: Math.floor(post.body.length / 200) + 2,
    publishedAt: DATES[dateIndex],
    tags: TAGS[tagsIndex],
    featured: post.id <= 3,
  };
}
