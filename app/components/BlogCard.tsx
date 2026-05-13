import Link from 'next/link';

interface BlogCardProps {
  post: {
    id: string;
    title: string;
    excerpt: string;
    image_url: string;
    created_at: string;
    categories?: { name: string } | null;
  };
}

export default function BlogCard({ post }: BlogCardProps) {
  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <Link href={`/post/${post.id}`} className="block h-full group">
      <article className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-gray-100 dark:border-slate-800 hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
      <div className="relative h-56 w-full overflow-hidden bg-gray-200 dark:bg-slate-800">
        {post.image_url ? (
          <img
            src={post.image_url}
            alt={post.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {post.categories && (
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 text-xs font-semibold tracking-wide bg-white/90 dark:bg-slate-900/90 text-indigo-600 dark:text-indigo-400 rounded-full backdrop-blur-md shadow-sm uppercase">
              {post.categories.name}
            </span>
          </div>
        )}
      </div>
      <div className="p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {date}
        </div>
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-indigo-500 transition-colors">
          {post.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 line-clamp-3 mb-6 flex-grow leading-relaxed">
          {post.excerpt}
        </p>
        <div className="mt-auto">
          <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400 group-hover:text-indigo-800 dark:group-hover:text-indigo-300 flex items-center gap-2 transition-colors w-fit">
            Read Story 
            <span className="transform transition-transform group-hover:translate-x-1" aria-hidden="true">&rarr;</span>
          </div>
        </div>
      </div>
    </article>
    </Link>
  );
}
