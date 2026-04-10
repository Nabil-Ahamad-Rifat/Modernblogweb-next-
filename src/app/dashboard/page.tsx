import React from 'react';
import { fetchPosts } from '@/lib/api';
import { 
  BarChart3, 
  Users, 
  BookOpen, 
  Eye, 
  Plus, 
  Settings, 
  TrendingUp, 
  Calendar,
  MoreVertical,
  Edit,
  Trash2
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import CategoryBadge from '@/component/shared/CategoryBadge';

export const metadata = {
  title: 'Admin Dashboard',
  description: 'Manage your blog posts, track analytics, and configure your profile.',
};

export default async function DashboardPage() {
  const allPosts = await fetchPosts();
  const recentPosts = allPosts.slice(0, 6);

  const stats = [
    { label: 'Total Posts', value: allPosts.length.toString(), icon: <BookOpen className="text-indigo-600" />, trend: '+4 this month' },
    { label: 'Total Views', value: '124.8k', icon: <Eye className="text-violet-600" />, trend: '+12.5%' },
    { label: 'Total Users', value: '12,450', icon: <Users className="text-sky-600" />, trend: '+8%' },
    { label: 'Avg. Read Time', value: '4.2m', icon: <BarChart3 className="text-emerald-600" />, trend: '-2%' },
  ];

  return (
    <div className="bg-muted/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-black tracking-tight">Dashboard Overview</h1>
            <p className="text-muted-foreground">Welcome back, Admin. Here's what's happening today.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-xl font-bold text-sm hover:bg-muted transition-colors">
              <Calendar size={18} />
              Set Date Range
            </button>
            <button className="flex items-center gap-2 px-6 py-2 gradient-brand text-white rounded-xl font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-indigo-200 dark:shadow-none">
              <Plus size={18} />
              New Post
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-card border border-border p-6 rounded-3xl group hover:border-indigo-500/50 transition-colors">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-muted rounded-2xl group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                  stat.trend.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                }`}>
                  {stat.trend}
                </span>
              </div>
              <p className="text-2xl font-black">{stat.value}</p>
              <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Content Table */}
          <div className="lg:col-span-2 bg-card border border-border rounded-[2.5rem] overflow-hidden">
            <div className="p-8 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-bold">Recent Content</h2>
              <Link href="/blog" className="text-sm font-bold text-indigo-600 hover:underline">View all posts</Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-muted/50 text-xs font-black uppercase tracking-widest text-muted-foreground">
                    <th className="px-8 py-4">Title</th>
                    <th className="px-8 py-4">Category</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-muted/30 transition-colors group">
                      <td className="px-8 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 relative rounded-lg overflow-hidden shrink-0">
                            <Image src={post.coverImage || ''} alt={post.title} fill className="object-cover" />
                          </div>
                          <span className="text-sm font-bold line-clamp-1">{post.title}</span>
                        </div>
                      </td>
                      <td className="px-8 py-4">
                        <CategoryBadge name={post.category || ''} color={post.categoryColor} />
                      </td>
                      <td className="px-8 py-4">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                          Published
                        </span>
                      </td>
                      <td className="px-8 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-indigo-600 transition-colors" title="Edit">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-rose-600 transition-colors" title="Delete">
                            <Trash2 size={16} />
                          </button>
                          <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground transition-colors">
                            <MoreVertical size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions & Profile */}
          <div className="space-y-8">
            <div className="bg-card border border-border rounded-[2.5rem] p-8">
              <h2 className="text-xl font-bold mb-6">Your Profile</h2>
              <div className="text-center">
                <div className="relative w-24 h-24 mx-auto rounded-full p-1 border-4 border-indigo-500 mb-4">
                  <div className="w-full h-full relative rounded-full overflow-hidden">
                    <Image src="https://i.pravatar.cc/150?img=11" alt="Admin" fill className="object-cover" />
                  </div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 border-4 border-card rounded-full" />
                </div>
                <h3 className="text-lg font-bold">Nabil Ahmad Rifat</h3>
                <p className="text-sm text-muted-foreground mb-6">Senior Content Architect</p>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-muted rounded-xl text-sm font-bold hover:bg-border transition-colors">Edit Profile</button>
                  <button className="p-2 bg-muted rounded-xl text-muted-foreground hover:text-foreground transition-colors">
                    <Settings size={20} />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-[2.5rem] p-8">
              <h2 className="text-xl font-bold mb-4">Engagement Rate</h2>
              <div className="flex items-end gap-2 h-32 mb-4">
                {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                  <div key={i} className="flex-1 bg-indigo-100 dark:bg-indigo-900/30 rounded-t-lg relative group transition-all hover:bg-indigo-500">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-indigo-500 rounded-lg group-hover:scale-y-110 transition-transform origin-bottom" 
                      style={{ height: `${h}%` }} 
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp size={16} className="text-emerald-500" />
                  <span className="text-sm font-bold">+12% from last week</span>
                </div>
                <span className="text-xs text-muted-foreground">Updated daily</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
