import { createClient } from '@/utils/supabase/server'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WriteForm from './WriteForm';

export default async function WritePage() {
  const supabase = await createClient()
  
  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .order('name');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Write a Post</h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Share your thoughts with the world.</p>
          </div>
        </div>

        <WriteForm categories={categories || []} />
      </main>

      <Footer />
    </div>
  );
}
