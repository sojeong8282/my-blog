'use client';

import { useRouter } from 'next/navigation';
import BlogCard from './BlogCard';

export default function BlogList({ 
  initialPosts, 
  categories, 
  activeCategory 
}: { 
  initialPosts: any[], 
  categories: any[],
  activeCategory: string 
}) {
  const router = useRouter();

  const handleCategoryClick = (categoryId: string) => {
    router.push(`/?category=${categoryId}`, { scroll: false });
  };

  return (
    <div>
      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        <button
          onClick={() => handleCategoryClick('all')}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
            activeCategory === 'all'
              ? 'bg-indigo-600 text-white shadow-indigo-500/30'
              : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-md'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.id)}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${
              activeCategory === cat.id
                ? 'bg-indigo-600 text-white shadow-indigo-500/30'
                : 'bg-white dark:bg-slate-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400 hover:shadow-md'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Blog Grid */}
      {initialPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {initialPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-gray-50 dark:bg-slate-900/50 rounded-3xl border border-gray-100 dark:border-slate-800">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-slate-800 mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No posts found</h3>
          <p className="text-gray-500 dark:text-gray-400">Try selecting a different category.</p>
        </div>
      )}
    </div>
  );
}
