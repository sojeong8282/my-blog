import { createClient } from '@/utils/supabase/server'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BlogList from './components/BlogList';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const supabase = await createClient();
  const resolvedParams = await searchParams;
  const categoryId = (resolvedParams?.category as string) || 'all';

  // Fetch categories
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  // Fetch posts
  let query = supabase
    .from('posts')
    .select('*, categories(name)')
    .order('created_at', { ascending: false });

  if (categoryId && categoryId !== 'all') {
    query = query.eq('category_id', categoryId);
  }

  const { data: posts } = await query;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col font-sans selection:bg-indigo-500/30">
      <Navbar />

      {/* Hero Section */}
      <main className="flex-grow">
        <section className="w-full relative overflow-hidden py-24 sm:py-32 flex items-center justify-center border-b border-gray-100 dark:border-slate-900 bg-gray-50/50 dark:bg-slate-900/20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 blur-[100px] rounded-full mix-blend-multiply filter animate-blob"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 blur-[100px] rounded-full mix-blend-multiply filter animate-blob animation-delay-2000"></div>
          </div>

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <span className="inline-block py-1.5 px-4 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-sm font-semibold tracking-wide mb-6 border border-indigo-100 dark:border-indigo-500/20 shadow-sm backdrop-blur-md">
              소정이의 기술 기록
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-8 leading-[1.1]">
              소정이의 기술과 <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 dark:from-indigo-400 dark:via-purple-400 dark:to-pink-400">
                프로젝트 기록
              </span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
              소정이의 기술 학습, 프로젝트 경험, 디자인 인사이트를 기록하는 개인 블로그입니다.
            </p>
          </div>
        </section>

        {/* Blog Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="mb-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
              Latest Stories
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <BlogList
            initialPosts={posts || []}
            categories={categories || []}
            activeCategory={categoryId}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
