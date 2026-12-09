'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Mail, Phone, Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('access_token');
      if (!token) {
        router.push('/login');
        return;
      }

      try {
        const res = await fetch('https://medicare-app-zzys.onrender.com/api/users/me/', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          router.push('/login');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 font-semibold mb-6 transition">
          <ArrowLeft size={18} /> Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          {/* Header Banner */}
          <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-800"></div>
          
          <div className="px-6 sm:px-10 pb-10">
            {/* Avatar */}
            <div className="relative -mt-16 mb-6">
              <div className="w-32 h-32 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <User size={60} strokeWidth={1.5} />
                </div>
              </div>
            </div>

            {/* User Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-extrabold text-slate-900">
                  {user?.first_name || user?.username || 'User'}
                </h1>
                <p className="text-slate-500 font-medium capitalize flex items-center gap-2 mt-1">
                  <Shield size={16} className="text-blue-500" />
                  {user?.role || 'Patient'}
                </p>
              </div>

              <hr className="border-slate-100" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                  <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Username</p>
                    <p className="text-slate-900 font-semibold">{user?.username || 'N/A'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                  <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Email</p>
                    <p className="text-slate-900 font-semibold break-all">{user?.email || 'N/A'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                  <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Phone</p>
                    <p className="text-slate-900 font-semibold">{user?.phone_number || 'Not set'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                  <div className="p-2.5 bg-blue-100 text-blue-600 rounded-xl">
                    <Shield size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Role</p>
                    <p className="text-slate-900 font-semibold capitalize">{user?.role || 'Patient'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}