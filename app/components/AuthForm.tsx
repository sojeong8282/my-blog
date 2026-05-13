'use client';

import { useActionState, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { authenticate } from '@/app/actions/auth';

export default function AuthForm() {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [state, action, pending] = useActionState(authenticate, null);
  const router = useRouter();

  useEffect(() => {
    if (state?.type === 'success') {
      const timer = setTimeout(() => {
        router.push('/');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [state, router]);

  return (
    <div className="w-full max-w-md p-8 bg-white/10 dark:bg-black/20 backdrop-blur-xl rounded-3xl shadow-[0_8px_32px_0_rgba(31,38,135,0.1)] border border-white/20 dark:border-white/10">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
          {isLoginMode ? 'Welcome Back' : 'Create an Account'}
        </h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          {isLoginMode
            ? '로그인하여 서비스를 이용해보세요'
            : '계정을 생성하고 모든 기능을 누려보세요'}
        </p>
      </div>

      {state?.type === 'success' && (
        <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium text-center">
          {state.message}
        </div>
      )}

      {state?.type === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-sm font-medium text-center">
          {state.message}
        </div>
      )}

      <form action={action} className="space-y-5">
        <input type="hidden" name="mode" value={isLoginMode ? 'login' : 'signup'} />
        
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/50 border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-zinc-400 dark:text-white"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
          >
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-black/50 border border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all placeholder:text-zinc-400 dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={pending || state?.type === 'success'}
          className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl shadow-lg shadow-indigo-500/30 transition-all active:scale-[0.98] disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center gap-2"
        >
          {pending ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              처리 중...
            </>
          ) : isLoginMode ? (
            '로그인'
          ) : (
            '회원가입'
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-zinc-200/50 dark:border-zinc-800/50 text-center">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {isLoginMode ? '계정이 없으신가요?' : '이미 계정이 있으신가요?'}
          <button
            type="button"
            onClick={() => setIsLoginMode(!isLoginMode)}
            className="ml-2 text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
          >
            {isLoginMode ? '회원가입' : '로그인'}
          </button>
        </p>
      </div>
    </div>
  );
}
