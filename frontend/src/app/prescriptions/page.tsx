'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Activity, FileText, Pill, LogOut, UserCircle, 
  Download, Calendar, User, ChevronLeft 
} from 'lucide-react';

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) { router.push('/login'); return; }

    axios.get('http://127.0.0.1:8000/api/prescriptions/', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setPrescriptions(res.data);
      setLoading(false);
    }).catch(err => {
      if (err.response?.status === 401) router.push('/login');
      setLoading(false);
    });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    router.push('/login');
  };

  const downloadPDF = async (id: number) => {
    const token = localStorage.getItem('access_token');
    try {
      // Fetch the PDF as a blob
      const res = await axios.get(`https://medicare-app-zzys.onrender.com/api/prescriptions/${id}/pdf/`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'blob' // 👈 Important for downloading files
      });
      
      // Create a temporary URL for the blob and trigger download
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `prescription_${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert("Failed to download PDF. Make sure the backend is running.");
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* SIDEBAR (Same as Dashboard) */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col fixed h-full z-20">
        <div className="h-20 flex items-center px-8 border-b border-gray-100">
          <Link href="/" className="text-xl font-extrabold text-blue-700 flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-md"><Activity size={18} strokeWidth={3} /></div>
            MediCare
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <Link href="/doctor-dashboard" className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition">
            <Activity size={20} /> Overview
          </Link>
          <Link href="/prescriptions" className="flex items-center gap-3 px-4 py-3 w-full bg-blue-50 text-blue-700 rounded-xl font-semibold transition">
            <Pill size={20} /> Prescriptions
          </Link>
          <Link href="/invoices" className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition">
            <FileText size={20} /> My Invoices
          </Link>
          <button onClick={() => router.push('/doctor-dashboard')} className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition">
            <UserCircle size={20} /> My Profile
          </button>
        </nav>
        <div className="p-4 border-t border-gray-100">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-red-600 hover:bg-red-50 rounded-xl font-medium transition">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="h-20 bg-white border-b border-gray-200 flex items-center px-4 md:px-8 sticky top-0 z-30">
          <Link href="/doctor-dashboard" className="md:hidden mr-4 text-gray-500 hover:text-blue-600">
            <ChevronLeft size={24} />
          </Link>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">My Prescriptions</h1>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full flex-1">
          {prescriptions.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <Pill size={48} className="mx-auto mb-4 text-gray-300" />
              <p className="text-lg font-medium text-gray-700">No prescriptions written yet.</p>
              <p className="text-sm text-gray-500 mt-1">Complete an appointment to write a prescription.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {prescriptions.map((p: any) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                      <Pill size={20} />
                    </div>
                    <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">ID: #{p.id}</span>
                  </div>
                  
                  <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                    <User size={16} className="text-gray-400" /> 
                    {p.appointment?.patient?.user?.first_name} {p.appointment?.patient?.user?.last_name}
                  </h3>
                  
                  <p className="text-sm text-gray-500 flex items-center gap-2 mt-2 mb-4">
                    <Calendar size={14} /> {new Date(p.issued_date).toLocaleDateString()}
                  </p>

                  <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-600 mb-4 flex-1">
                    <p className="font-semibold text-xs text-gray-400 mb-1 uppercase tracking-wide">Instructions</p>
                    {p.instructions || "No special instructions."}
                  </div>

                  <button onClick={() => downloadPDF(p.id)} 
                    className="w-full py-2.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-1 active:scale-95 cursor-pointer"
                  >
                    <Download size={16} /> Download PDF
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}