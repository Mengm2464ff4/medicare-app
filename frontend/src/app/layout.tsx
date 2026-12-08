'use client';

import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (localStorage.getItem('theme') === 'dark') {
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  if (!mounted) {
    return (
      <html lang="en">
        <body>{children}</body>
      </html>
    );
  }

  return (
    /* 👇 THIS IS THE FIX: The html tag MUST have the className tied to state */
    <html lang="en" className={isDark ? 'dark' : ''} style={{ backgroundColor: isDark ? '#0f172a' : '#f8fafc' }}>
      <body className="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
        
        <button 
          onClick={toggleTheme}
          type="button"
          className="fixed bottom-6 right-6 z-[9999] p-3 bg-white dark:bg-slate-800 rounded-full shadow-xl border border-slate-200 dark:border-slate-700 hover:scale-110 transition-transform cursor-pointer"
        >
          {isDark ? (
            <Sun size={24} className="text-amber-400 pointer-events-none" />
          ) : (
            <Moon size={24} className="text-slate-600 pointer-events-none" />
          )}
        </button>

        {children}
      </body>
    </html>
  );
}