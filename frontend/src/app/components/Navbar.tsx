'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Activity, LayoutDashboard, LogOut, Menu, X, User, ChevronDown } from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [userRole, setUserRole] = useState('Patient');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    setIsLoggedIn(!!token);
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    setIsLoggedIn(false);
    setIsMenuOpen(false);
    setIsProfileOpen(false);
    router.push('/login');
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/doctors', label: 'Doctors' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm z-50 border-b border-gray-100 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-blue-700 dark:text-blue-400 flex items-center gap-2 z-50 relative">
          <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-lg">
            <Activity size={20} strokeWidth={3} />
          </div>
          MediCare
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 text-gray-600 dark:text-slate-300 font-semibold text-sm">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={`hover:text-blue-600 dark:hover:text-blue-400 transition ${pathname === link.href ? 'text-blue-600 dark:text-blue-400' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden md:flex gap-4 items-center">
          {isLoggedIn ? (
            <div className="relative" ref={dropdownRef}>
              
              {/* Profile Button - FIXED FOR DARK MODE */}
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-3 p-1 pr-3 rounded-full bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 transition border border-gray-200 dark:border-slate-700 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                  {userRole.charAt(0).toUpperCase()}
                </div>
                <div className="text-left hidden lg:block">
                  <p className="text-sm font-bold text-gray-900 dark:text-white leading-tight">{userRole}</p>
                  <p className="text-xs text-gray-500 dark:text-slate-400 font-medium">{userRole} Account</p>
                </div>
                <ChevronDown size={16} className={`text-gray-400 dark:text-slate-500 transition-transform ${isProfileOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu - FIXED FOR DARK MODE */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-black/50 border border-gray-100 dark:border-slate-700 overflow-hidden"
                  >
                    <div className="p-2 space-y-1">
                      <Link href="/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl transition">
                        <User size={18} className="text-gray-400 dark:text-slate-500" /> My Profile
                      </Link>
                      <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-gray-700 dark:text-slate-200 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl transition">
                        <LayoutDashboard size={18} className="text-gray-400 dark:text-slate-500" /> Dashboard
                      </Link>
                    </div>
                    <div className="p-2 border-t border-gray-100 dark:border-slate-700">
                      <button onClick={handleLogout} className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition">
                        <LogOut size={18} /> Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <>
              <Link href="/login" className="px-5 py-2.5 text-blue-600 dark:text-blue-400 font-bold hover:bg-blue-50 dark:hover:bg-slate-800 rounded-xl transition">
                Login
              </Link>
              <Link href="/login" className="px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 dark:shadow-none transition transform hover:-translate-y-0.5">
                Book Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition z-50 relative"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="md:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 overflow-hidden shadow-xl"
          >
            <div className="px-4 py-6 space-y-2 flex flex-col">
              
              {isLoggedIn && (
                <div className="flex items-center gap-4 p-4 mb-2 bg-blue-50/50 dark:bg-slate-800 rounded-2xl border border-blue-100 dark:border-slate-700">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white font-bold text-xl shadow-sm">
                    {userRole.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-base font-bold text-gray-900 dark:text-white">{userRole}</p>
                    <p className="text-sm text-gray-500 dark:text-slate-400 font-medium">{userRole} Account</p>
                  </div>
                </div>
              )}

              {navLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={`text-base font-semibold p-3 rounded-xl transition ${
                    pathname === link.href 
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                      : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              
              <hr className="border-gray-100 dark:border-slate-800 my-2" />
              
              {isLoggedIn ? (
                <>
                  <Link href="/profile" className="flex items-center gap-3 text-base font-semibold p-3 text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800 rounded-xl">
                    <User size={20} /> My Profile
                  </Link>
                  <Link href="/dashboard" className="flex items-center gap-3 text-base font-semibold p-3 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                    <LayoutDashboard size={20} /> Dashboard
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-3 text-base font-semibold p-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl w-full text-left">
                    <LogOut size={20} /> Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-center text-base font-bold p-3 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-slate-700 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800 transition">
                    Login
                  </Link>
                  <Link href="/login" className="text-center bg-blue-600 text-white text-base font-bold p-3 rounded-xl shadow-lg shadow-blue-200 dark:shadow-none hover:bg-blue-700 transition">
                    Book Now
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}