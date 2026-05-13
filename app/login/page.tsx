import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AuthForm from '../components/AuthForm';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col font-sans selection:bg-indigo-500/30">
      <Navbar />
      
      <main className="flex-grow relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 dark:bg-indigo-500/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-pink-400/20 dark:bg-fuchsia-500/10 blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 w-full flex justify-center">
          <AuthForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
