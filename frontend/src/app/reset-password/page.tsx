'use client';
import { useState, Suspense } from 'react';
import axios from 'axios';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Activity, Lock, Eye, EyeOff } from 'lucide-react';

function ResetPasswordContent() {
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const uid = searchParams.get('uid');
  const token = searchParams.get('token');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    setError('');

    try {
      const res = await axios.post('https://medicare-app-zzys.onrender.com/api/users/reset-password/', { uid, token, password });
      setMessage(res.data.message);
      setTimeout(() => router.push('/login'), 3000);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to reset password.');
    } finally {
      setLoading(false);
    }
  };

  if (!uid || !token) {
    return <div className="text-center text-red-500 font-bold p-10">Invalid reset link.</div>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full border border-gray-100">
        <div className="flex justify-center mb-8">
          <Link href="/" className="text-2xl font-extrabold text-blue-700 flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-md">
              <Activity size={20} strokeWidth={3} />
            </div>
            MediCare
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-center text-gray-900 mb-2">Create New Password</h2>
        <p className="text-gray-500 text-center mb-8">Your new password must be different from previous ones.</p>

        {message && <p className="bg-green-50 text-green-600 p-4 rounded-xl text-sm font-semibold text-center mb-6">{message} Redirecting...</p>}
        {error && <p className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold text-center mb-6">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
                   <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">New Password</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock size={20} className="text-gray-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition text-gray-900"
                placeholder="Enter new password"
                required
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <button disabled={loading} type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-bold shadow-lg shadow-blue-200 disabled:opacity-50">
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}