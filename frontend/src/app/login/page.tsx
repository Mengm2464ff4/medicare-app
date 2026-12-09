'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "../api";
import Link from "next/link";
import { motion } from 'framer-motion';
import { Activity, Lock, User, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Hardcoded year to prevent Next.js prerender errors
  const CURRENT_YEAR = 2026;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(username, password);
      
      const res = await fetch("https://medicare-app-zzys.onrender.com/api/users/me/", {
        headers: { Authorization: `Bearer ${data.access}` }
      });
      
      if (res.ok) {
        const userData = await res.json();
        if (userData.role === 'doctor') {
          router.push("/doctor-dashboard");
        } else if (userData.role === 'admin') {
          router.push("/admin-dashboard");
        } else {
          router.push("/dashboard");
        }
      } else {
        router.push("/dashboard");
      }

    } catch (err: any) {
      setError("Invalid username or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-white to-blue-50">
      
      {/* Left Side - Image & Branding (Desktop Only) */}
      <motion.div 
        initial={{ opacity: 0, x: -60 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex lg:w-1/2 relative bg-blue-950 overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200" 
            alt="Hospital" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/80 to-blue-900/60"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 w-full text-white">
          <Link href="/" className="text-3xl font-extrabold flex items-center gap-3 group w-fit">
            <div className="bg-white text-blue-700 p-2.5 rounded-2xl shadow-lg shadow-blue-900/50 group-hover:scale-105 transition-transform duration-300">
              <Activity size={28} strokeWidth={3} />
            </div>
            <span className="tracking-tight">MediCare</span>
          </Link>
          
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl xl:text-6xl font-extrabold leading-[1.1] mb-6 tracking-tight">
                Your Health,<br/> 
                <span className="text-blue-300">In Your Hands.</span>
              </h1>
              <p className="text-blue-100/90 text-lg max-w-md leading-relaxed">
                Access your medical records, book appointments, and consult with top specialists all in one secure platform.
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-blue-200">
                <ShieldCheck size={18} className="text-blue-300" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="w-px h-4 bg-blue-700"></div>
              <div className="flex items-center gap-2 text-sm text-blue-200">
                <Lock size={16} className="text-blue-300" />
                <span>256-bit Encryption</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <p className="text-blue-300/60 text-sm">
            © {CURRENT_YEAR} MediCare. All rights reserved.
          </p>
        </div>
      </motion.div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/" className="text-2xl font-extrabold text-blue-700 flex items-center gap-2 group">
              <div className="bg-blue-600 text-white p-2 rounded-xl shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
                <Activity size={22} strokeWidth={3} />
              </div>
              MediCare
            </Link>
          </div>

          {/* Card */}
          <div className="bg-white p-6 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100">
            
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">
                Welcome Back
              </h2>
              <p className="text-slate-500 font-medium text-sm sm:text-base">
                Please sign in to your account
              </p>
            </div>

            {/* Error Alert */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }} 
                animate={{ opacity: 1, y: 0 }} 
                className="bg-red-50 text-red-600 p-3.5 rounded-xl mb-6 text-sm font-semibold text-center border border-red-100 flex items-center justify-center gap-2"
                role="alert"
              >
                <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>{error}</span>
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-bold text-slate-700 mb-2">
                  Username
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User size={20} className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 sm:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all text-slate-900 font-medium placeholder:text-slate-400 text-base"
                    placeholder="Enter your username"
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="password" className="block text-sm font-bold text-slate-700">
                    Password
                  </label>
                  <Link 
                    href="/forgot-password" 
                    className="text-xs sm:text-sm text-blue-600 font-bold hover:text-blue-700 hover:underline transition-colors"
                  >
                    Forgot?
                  </Link>
                </div>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={20} className="text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-3.5 sm:py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all text-slate-900 font-medium placeholder:text-slate-400 text-base"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none focus:text-blue-500 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3.5 sm:py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all font-bold shadow-lg shadow-blue-200/50 hover:shadow-blue-300/60 flex justify-center items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-base mt-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200"></div>
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="px-3 bg-white text-slate-400 font-medium">New to MediCare?</span>
              </div>
            </div>

            {/* Register Link */}
            <Link 
              href="/register" 
              className="block w-full text-center py-3.5 border-2 border-slate-200 rounded-xl text-slate-700 font-bold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all text-base"
            >
              Create an account
            </Link>
          </div>

          {/* Mobile Trust Indicators */}
          <div className="lg:hidden flex items-center justify-center gap-4 mt-6 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-blue-500" />
              <span>HIPAA Compliant</span>
            </div>
            <div className="w-px h-3 bg-slate-200"></div>
            <div className="flex items-center gap-1.5">
              <Lock size={13} className="text-blue-500" />
              <span>256-bit Encryption</span>
            </div>
          </div>

          {/* Mobile Footer */}
          <p className="lg:hidden text-center text-slate-400 text-xs mt-6">
            © {CURRENT_YEAR} MediCare. All rights reserved.
          </p>
        </motion.div>
      </div>
    </div>
  );
}