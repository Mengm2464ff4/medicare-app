'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Users, Stethoscope, CalendarCheck, FileText, LogOut, Activity, Settings } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ patients: 0, doctors: 0, appointments: 0, invoices: 0 });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) { router.push('/login'); return; }
    
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      axios.get('https://medicare-app-zzys.onrender.com/api/patients/', { headers }),
      axios.get('https://medicare-app-zzys.onrender.com/api/doctors/'), // No headers needed here
      axios.get('https://medicare-app-zzys.onrender.com/api/appointments/', { headers }),
      axios.get('https://medicare-app-zzys.onrender.com/api/invoices/', { headers })
    ]).then(([p, d, a, i]) => {
      setStats({ patients: p.data.length, doctors: d.data.length, appointments: a.data.length, invoices: i.data.length });
      setLoading(false);
    }).catch(() => {
      router.push('/login');
    });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    router.push('/login');
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading admin data...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white hidden md:flex flex-col fixed h-full">
        <div className="h-20 flex items-center px-8 border-b border-gray-800">
          <Link href="/" className="text-xl font-extrabold flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg"><Activity size={18} /></div>
            MediCare
          </Link>
        </div>
        <div className="p-4 bg-gray-800 m-4 rounded-xl text-center">
          <p className="text-sm text-gray-400">Logged in as</p>
          <p className="font-bold text-lg">Administrator</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin-dashboard" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl font-semibold">
            <Activity size={20} /> Admin Dashboard
          </Link>
          <Link href="/medicines" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-xl transition">
            <FileText size={20} /> Manage Medicines
          </Link>
          {/* Link to Django Admin */}
          <a href="http://127.0.0.1:8000/admin/" target="_blank" rel="noreferrer" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-xl transition">
            <Settings size={20} /> Django Admin
          </a>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-red-400 hover:bg-gray-800 rounded-xl transition font-medium">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        <h1 className="text-3xl font-extrabold text-gray-800 mb-8">System Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Users size={24} />
            </div>
            <p className="text-gray-500 text-sm font-medium">Total Patients</p>
            <h3 className="text-3xl font-extrabold text-gray-800">{stats.patients}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
              <Stethoscope size={24} />
            </div>
            <p className="text-gray-500 text-sm font-medium">Total Doctors</p>
            <h3 className="text-3xl font-extrabold text-gray-800">{stats.doctors}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4">
              <CalendarCheck size={24} />
            </div>
            <p className="text-gray-500 text-sm font-medium">Appointments</p>
            <h3 className="text-3xl font-extrabold text-gray-800">{stats.appointments}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mb-4">
              <FileText size={24} />
            </div>
            <p className="text-gray-500 text-sm font-medium">Invoices Generated</p>
            <h3 className="text-3xl font-extrabold text-gray-800">{stats.invoices}</h3>
          </div>
        </div>
      </main>
    </div>
  );
}