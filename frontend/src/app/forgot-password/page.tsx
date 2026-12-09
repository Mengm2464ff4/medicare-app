'use client';
import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Activity, Mail, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevents the page from refreshing
    setLoading(true);
    setMessage('');
    setError('');

    // Check if email is typed
    if (!email) {
      setError("Please enter your email address.");
      setLoading(false);
      return;
    }

    try {
      // Send request to Django
      const res = await axios.post('https://medicare-app-zzys.onrender.com/api/users/forgot-password/', { email });
      setMessage(res.data.message);
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full border border-gray-100"
      >
        <div className="flex justify-center mb-8">
          <Link href="/" className="text-2xl font-extrabold text-blue-700 flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-md">
              <Activity size={20} strokeWidth={3} />
            </div>
            MediCare
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Forgot Password?</h2>
        <p className="text-gray-500 text-center mb-8">Enter your email and we'll send you a reset link.</p>

        {/* Success Message */}
        {message && (
          <div className="bg-green-50 text-green-600 p-4 rounded-xl text-sm font-semibold text-center mb-6 border border-green-100">
            {message}
          </div>
        )}
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold text-center mb-6 border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail size={20} className="text-gray-400" />
              </div>
             <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
               className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition text-black font-bold text-lg" // 👈 ADDED text-black and font-bold
              placeholder="you@example.com"
              required
              />
            </div>
          </div>

          <button 
            disabled={loading} 
            type="submit" 
            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-bold shadow-lg shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <Link href="/login" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 font-bold transition">
            <ArrowLeft size={16} /> Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
}