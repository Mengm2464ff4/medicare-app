'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, CalendarCheck, Stethoscope, LogOut, PlusCircle, 
  Activity, Clock, ChevronRight, FileText, Menu, X 
} from 'lucide-react';

export default function DashboardPage() {
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [doctorsCount, setDoctorsCount] = useState(0); 
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) { router.push('/login'); return; }
    
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      axios.get('https://medicare-app-zzys.onrender.com/api/patients/', { headers }),
      axios.get('https://medicare-app-zzys.onrender.com/api/appointments/', { headers }),
      axios.get('https://medicare-app-zzys.onrender.com/api/doctors/', { headers }) 
    ]).then(([resPatients, resAppointments, resDoctors]) => {
      setPatients(resPatients.data);
      setAppointments(resAppointments.data);
      setDoctorsCount(resDoctors.data.length); 
      setLoading(false);
      const sortedAppointments = resAppointments.data.sort((a: any, b: any) => {
        return new Date(b.appointment_date).getTime() - new Date(a.appointment_date).getTime();
      });

       setAppointments(sortedAppointments)
    }).catch((err) => { 
      if(err.response?.status === 401) {
        localStorage.removeItem('access_token');
        router.push('/login'); 
      }
      setLoading(false); 
    });
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    router.push('/login');
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 transition-colors">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    // ✅ FIXED: Added "as const" to satisfy Vercel's TypeScript
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } }
  };

  const navLinks = [
    { href: '/dashboard', icon: Activity, label: 'Dashboard', active: true },
    { href: '/book', icon: CalendarCheck, label: 'Book Appointment' },
    { href: '/doctors', icon: Stethoscope, label: 'Find Doctors' },
    { href: '/prescriptions', icon: FileText, label: 'Prescriptions' }, 
    { href: '/invoices', icon: FileText, label: 'My Invoices' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex transition-colors">
      
      {/* ================= DESKTOP SIDEBAR ================= */}
      <motion.aside 
        initial={{ x: -250 }} animate={{ x: 0 }} transition={{ duration: 0.4, ease: "easeOut" as const }}
        className="w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 hidden md:flex flex-col fixed h-full z-20 transition-colors"
      >
        <div className="h-20 flex items-center px-8 border-b border-gray-100 dark:border-slate-700">
          <Link href="/" className="text-xl font-extrabold text-blue-700 dark:text-blue-400 flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-md">
              <Activity size={18} strokeWidth={3} />
            </div>
            MediCare
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2 mt-4">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition ${
                link.active 
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold' 
                  : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <link.icon size={20} /> {link.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-slate-700">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-medium transition">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </motion.aside>

      {/* ================= MOBILE DRAWER MENU ================= */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-slate-800 z-50 flex flex-col md:hidden shadow-2xl transition-colors"
            >
              <div className="h-20 flex items-center justify-between px-6 border-b border-gray-100 dark:border-slate-700">
                <Link href="/" className="text-xl font-extrabold text-blue-700 dark:text-blue-400 flex items-center gap-2">
                  <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-md">
                    <Activity size={18} strokeWidth={3} />
                  </div>
                  MediCare
                </Link>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
                  <X size={24} />
                </button>
              </div>
              <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {navLinks.map((link) => (
                  <Link 
                    key={link.href} 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-xl font-medium transition ${
                      link.active 
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold' 
                        : 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700'
                    }`}
                  >
                    <link.icon size={22} /> {link.label}
                  </Link>
                ))}
              </nav>
              <div className="p-4 border-t border-gray-100 dark:border-slate-700">
                <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3.5 w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-medium transition">
                  <LogOut size={22} /> Logout
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        
        {/* Top Header */}
        <motion.header 
          initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}
          className="h-20 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 transition-colors"
        >
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 -ml-2 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Overview</h1>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <Link href="/book" className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-blue-200 dark:shadow-none transition transform hover:-translate-y-0.5">
              <PlusCircle size={18} /> New Appointment
            </Link>
            
            <div className="flex items-center gap-3 md:border-l border-gray-200 dark:border-slate-700 md:pl-6">
              <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-teal-400 rounded-full flex items-center justify-center text-white font-bold shadow-sm shrink-0">
                P
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-bold text-gray-800 dark:text-white">Patient</p>
                <p className="text-xs text-gray-500 dark:text-slate-400">Patient Account</p>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Dashboard Body */}
        <motion.div 
          variants={containerVariants} initial="hidden" animate="show"
          className="p-4 md:p-8 max-w-7xl mx-auto w-full flex-1"
        >
          
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4 md:gap-6 transition-shadow hover:shadow-md">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center shrink-0">
                <Users size={28} className="md:w-8 md:h-8" />
              </div>
              <div>
                <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium mb-1">Total Patients</p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 dark:text-white">{patients.length}</h3>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4 md:gap-6 transition-shadow hover:shadow-md">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-2xl flex items-center justify-center shrink-0">
                <CalendarCheck size={28} className="md:w-8 md:h-8" />
              </div>
              <div>
                <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium mb-1">Appointments</p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 dark:text-white">{appointments.length}</h3>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4 md:gap-6 transition-shadow hover:shadow-md sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center shrink-0">
                <Stethoscope size={28} className="md:w-8 md:h-8" />
              </div>
              <div>
                <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium mb-1">Active Doctors</p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 dark:text-white">{doctorsCount}</h3>
              </div>
            </motion.div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            
            {/* Recent Appointments */}
            <motion.div variants={itemVariants} className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden transition-colors">
              <div className="p-4 md:p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-800 dark:text-white">Recent Appointments</h2>
                <Link href="/appointments" className="text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline">View All</Link>
              </div>
              <div className="p-4 md:p-6">
                {appointments.length === 0 ? (
                  <p className="text-gray-500 dark:text-slate-400 text-center py-8">No appointments found.</p>
                ) : (
                  <div className="space-y-3 md:space-y-4">
                    {appointments.map((a: any, index: number) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + (index * 0.1) }}
                        key={a.id} 
                        className="flex flex-col sm:flex-row sm:items-center justify-between p-3 md:p-4 bg-gray-50 dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-700 hover:shadow-md transition-all gap-3"
                      >
                        <div className="flex items-center gap-3 md:gap-4">
                          <div className="w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-slate-800 rounded-xl shadow-sm flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                            <Clock size={20} className="md:w-6 md:h-6" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-800 dark:text-white text-sm md:text-base">
                              Dr. {a.doctor?.user?.first_name} {a.doctor?.user?.last_name}
                            </p>
                            <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400">{new Date(a.appointment_date).toLocaleString()}</p>
                          </div>
                        </div>
                        <span className={`self-start sm:self-center px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-bold ${
                          a.status === 'Pending' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' : 
                          a.status === 'Confirmed' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' : 
                          'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        }`}>
                          {a.status}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={itemVariants} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 p-4 md:p-6 transition-colors">
              <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4 md:mb-6">Quick Actions</h2>
              
              <div className="space-y-3 md:space-y-4">
                <Link href="/book" className="flex items-center justify-between p-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-200 dark:shadow-none transform hover:-translate-y-0.5 active:scale-95">
                  <div className="flex items-center gap-3 font-semibold">
                    <CalendarCheck size={20} /> Book Appointment
                  </div>
                  <ChevronRight size={20} />
                </Link>

                <Link href="/invoices" className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-gray-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500 text-gray-700 dark:text-slate-300 rounded-xl transition font-semibold transform hover:-translate-y-0.5 active:scale-95">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-blue-600 dark:text-blue-400" /> Pay Invoice
                  </div>
                  <ChevronRight size={20} className="text-gray-400 dark:text-slate-500" />
                </Link>

                <Link href="/doctors" className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border-2 border-gray-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500 text-gray-700 dark:text-slate-300 rounded-xl transition font-semibold transform hover:-translate-y-0.5 active:scale-95">
                  <div className="flex items-center gap-3">
                    <Stethoscope size={20} className="text-blue-600 dark:text-blue-400" /> Find a Doctor
                  </div>
                  <ChevronRight size={20} className="text-gray-400 dark:text-slate-500" />
                </Link>
              </div>
            </motion.div>

          </div>

        </motion.div>
      </main>
    </div>
  );
}