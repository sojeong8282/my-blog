import { createClient } from '@/utils/supabase/server';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ShareButton from '../../components/ShareButton';

export default async function PostDetail({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  
  const supabase = await createClient();
  const { data: post, error } = await supabase
    .from('posts')
    .select('*, categories(name)')
    .eq('id', id)
    .single();

  if (!post || error) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center p-12 bg-gray-50 dark:bg-slate-900/50 rounded-3xl border border-gray-100 dark:border-slate-800">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Post not found</h1>
            <p className="text-gray-500 dark:text-gray-400">The article you are looking for does not exist or has been removed.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const date = new Date(post.created_at).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col font-sans selection:bg-indigo-500/30">
      <Navbar />
      
      <main className="flex-grow">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          {/* Header Section */}
          <header className="mb-12 text-center">
            {post.categories && (
              <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full uppercase shadow-sm">
                {post.categories.name}
              </span>
            )}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight tracking-tight">
              {post.title}
            </h1>
            
            {/* Author Info & Share */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-600 dark:text-gray-400 mt-10">
              <div className="flex items-center gap-4 px-6 py-3 bg-white/50 dark:bg-slate-900/50 rounded-full border border-gray-100 dark:border-slate-800 backdrop-blur-sm shadow-sm">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 p-[2px]">
                  <div className="w-full h-full bg-white dark:bg-slate-950 rounded-full flex items-center justify-center overflow-hidden">
                    <img src="https://ui-avatars.com/api/?name=Admin+User&background=random" alt="Author" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900 dark:text-white text-base">Admin User</div>
                  <div className="text-sm font-medium">{date}</div>
                </div>
              </div>
              <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-700"></div>
              <ShareButton />
            </div>
          </header>

          {/* Thumbnail */}
          {post.image_url && (
            <div className="relative w-full aspect-[21/9] rounded-[2rem] overflow-hidden mb-16 shadow-2xl border border-gray-100 dark:border-slate-800">
              <img 
                src={post.image_url} 
                alt={post.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none mix-blend-multiply"></div>
            </div>
          )}

          {/* Content */}
          <div className="prose prose-lg sm:prose-xl prose-indigo dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:text-gray-600 dark:prose-p:text-gray-300 prose-headings:font-bold prose-a:text-indigo-600 dark:prose-a:text-indigo-400">
            {post.content.split('\n').map((paragraph: string, index: number) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
