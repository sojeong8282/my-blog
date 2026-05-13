export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-slate-950 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
            Sojung's Blog
          </span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-xs">
            소정이의 기술 학습, 프로젝트 경험, 디자인 인사이트를 기록하는 개인 블로그
          </p>
        </div>
        <div className="text-center md:text-right text-sm text-gray-500 dark:text-gray-400">
          <p>© {new Date().getFullYear()} Sojung's Blog. All rights reserved.</p>
          <div className="flex gap-4 justify-center md:justify-end mt-2">
            <a href="#" className="hover:text-indigo-500 transition-colors">Twitter</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">GitHub</a>
            <a href="#" className="hover:text-indigo-500 transition-colors">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
