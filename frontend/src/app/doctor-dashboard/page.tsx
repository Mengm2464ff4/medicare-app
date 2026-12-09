'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, CalendarCheck, LogOut, Activity, Clock, 
  FileText, Menu, X, CheckCircle2, UserCircle, Pill 
} from 'lucide-react';

export default function DoctorDashboard() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'Upcoming' | 'Past'>('Upcoming');
  
  // Modal States
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  // Separate state for the prescription modal
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  // Profile Form State
  const [profileData, setProfileData] = useState({ first_name: '', last_name: '', specialization: '', license_number: '' });
  const [profileMsg, setProfileMsg] = useState('');
  
  // Prescription Form State
  const [prescReason, setPrescReason] = useState('');
  const [prescMedicines, setPrescMedicines] = useState('');

  const router = useRouter();

  const fetchAppointments = () => {
    const token = localStorage.getItem('access_token');
    if (!token) { router.push('/login'); return; }

    axios.get('https://medicare-app-zzys.onrender.com/api/appointments/', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      const sorted = res.data.sort((a: any, b: any) => 
        new Date(b.appointment_date).getTime() - new Date(a.appointment_date).getTime()
      );
      setAppointments(sorted);
      setLoading(false);
    }).catch((err) => {
      if (err.response?.status === 401) {
        localStorage.removeItem('access_token');
        router.push('/login');
      }
      setLoading(false);
    });
  };

  const fetchProfile = () => {
    const token = localStorage.getItem('access_token');
    axios.get('https://medicare-app-zzys.onrender.com/api/doctors/profile/', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setProfileData(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchAppointments();
    fetchProfile();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    router.push('/login');
  };

  const updateStatus = async (id: number, newStatus: string) => {
    setUpdatingId(id);
    const token = localStorage.getItem('access_token');
    try {
      await axios.patch(`https://medicare-app-zzys.onrender.com/api/appointments/${id}/`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchAppointments();
    } catch (err) {
      alert("Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('access_token');
    try {
      await axios.patch('https://medicare-app-zzys.onrender.com/api/doctors/profile/', profileData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfileMsg('Profile updated successfully!');
      setTimeout(() => { setProfileMsg(''); setShowProfileModal(false); }, 2000);
    } catch (err) {
      setProfileMsg('Failed to update profile.');
    }
  };
  
  const handlePrescriptionSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('access_token');
    
    try {
      await axios.post('https://medicare-app-zzys.onrender.com/api/prescriptions/', {
        appointment_id: selectedAppointment.id,
        diagnosis: prescReason, 
        medicines: prescMedicines,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      await updateStatus(selectedAppointment.id, 'Completed');
      setIsPrescriptionModalOpen(false);
      setSelectedAppointment(null);
      alert("Prescription successfully saved!");
      
    } catch (err: any) {
      console.error("FULL ERROR:", err.response?.data);
      alert("Failed to save. Check the browser console.");
    }
  };
 
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
    </div>
  );

  const pendingCount = appointments.filter(a => a.status === 'Pending').length;
  const confirmedCount = appointments.filter(a => a.status === 'Confirmed').length;

  const displayedAppointments = appointments.filter(a => {
    const isPast = a.status === 'Completed' || a.status === 'Cancelled';
    return activeTab === 'Past' ? isPast : !isPast;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex transition-colors">
      
      {/* SIDEBAR */}
      <motion.aside initial={{ x: -250 }} animate={{ x: 0 }} className="w-64 bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 hidden md:flex flex-col fixed h-full z-20 transition-colors">
        <div className="h-20 flex items-center px-8 border-b border-gray-100 dark:border-slate-700">
          <Link href="/" className="text-xl font-extrabold text-blue-700 dark:text-blue-400 flex items-center gap-2">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-md"><Activity size={18} strokeWidth={3} /></div>
            MediCare
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2 mt-4">
          <Link href="/doctor-dashboard" className="flex items-center gap-3 px-4 py-3 w-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-xl font-semibold transition">
            <Activity size={20} /> Overview
          </Link>
          <Link href="/prescriptions" className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl font-medium transition">
            <Pill size={20} /> Prescriptions
          </Link>
          <Link href="/invoices" className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl font-medium transition">
            <FileText size={20} /> My Invoices
          </Link>
          <button onClick={() => setShowProfileModal(true)} className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-xl font-medium transition">
            <UserCircle size={20} /> My Profile
          </button>
        </nav>
        <div className="p-4 border-t border-gray-100 dark:border-slate-700">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl font-medium transition">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </motion.aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <header className="h-20 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30 transition-colors">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden p-2 -ml-2 text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg">
              <Menu size={24} />
            </button>
            <h1 className="text-xl md:text-2xl font-bold text-gray-800 dark:text-white">Doctor Portal</h1>
          </div>
          <div className="flex items-center gap-3 md:border-l border-gray-200 dark:border-slate-700 md:pl-6 cursor-pointer hover:opacity-80 transition" onClick={() => setShowProfileModal(true)}>
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-teal-400 rounded-full flex items-center justify-center text-white font-bold shadow-sm shrink-0">
              {profileData.first_name?.[0] || 'D'}
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-bold text-gray-800 dark:text-white">Dr. {profileData.first_name} {profileData.last_name}</p>
              <p className="text-xs text-gray-500 dark:text-slate-400">{profileData.specialization}</p>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full flex-1">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center shrink-0"><Users size={28} /></div>
              <div>
                <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium mb-1">Total Appointments</p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 dark:text-white">{appointments.length}</h3>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center shrink-0"><Clock size={28} /></div>
              <div>
                <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium mb-1">Pending Requests</p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 dark:text-white">{pendingCount}</h3>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4 sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center shrink-0"><CheckCircle2 size={28} /></div>
              <div>
                <p className="text-gray-500 dark:text-slate-400 text-xs md:text-sm font-medium mb-1">Confirmed</p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-gray-800 dark:text-white">{confirmedCount}</h3>
              </div>
            </motion.div>
          </div>

          {/* Appointments List */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 overflow-hidden">
            <div className="border-b border-gray-100 dark:border-slate-700 flex items-center px-4 md:px-6 pt-4 gap-6">
              <button onClick={() => setActiveTab('Upcoming')} className={`pb-4 font-bold text-sm ${activeTab === 'Upcoming' ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400' : 'text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white'}`}>Upcoming Schedule</button>
              <button onClick={() => setActiveTab('Past')} className={`pb-4 font-bold text-sm ${activeTab === 'Past' ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400' : 'text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white'}`}>Past History</button>
            </div>
            
            <div className="p-4 md:p-6">
              {displayedAppointments.length === 0 ? (
                <div className="text-center py-10">
                  <CalendarCheck size={48} className="mx-auto mb-4 text-gray-300 dark:text-slate-600" />
                  <p className="text-gray-500 dark:text-slate-400 font-medium">No {activeTab.toLowerCase()} appointments found.</p>
                </div>
              ) : (
                <div className="space-y-3 md:space-y-4">
                  {displayedAppointments.map((a: any) => (
                    <div key={a.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-gray-50 dark:bg-slate-900/50 rounded-xl border border-gray-100 dark:border-slate-700 gap-4">
                      <div className="flex items-start md:items-center gap-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-slate-800 rounded-full shadow-sm flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0"><Users size={20} /></div>
                        <div>
                          <p className="font-bold text-gray-800 dark:text-white text-sm md:text-base">{a.patient?.user?.first_name} {a.patient?.user?.last_name}</p>
                          <p className="text-xs md:text-sm text-gray-500 dark:text-slate-400">{new Date(a.appointment_date).toLocaleString()}</p>
                          <p className="text-xs text-gray-400 dark:text-slate-500 mt-1 italic">Reason: {a.reason || 'N/A'}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          a.status === 'Pending' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' : 
                          a.status === 'Confirmed' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400'
                        }`}>{a.status}</span>
                        
                        {a.status === 'Pending' && (
                          <button onClick={() => updateStatus(a.id, 'Confirmed')} disabled={updatingId === a.id} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm disabled:opacity-50">
                            {updatingId === a.id ? 'Confirming...' : 'Confirm'}
                          </button>
                        )}
                        {a.status === 'Confirmed' && (
                          <button 
                            onClick={() => {
                              setSelectedAppointment(a);
                              setIsPrescriptionModalOpen(true);
                              setPrescReason('');
                              setPrescMedicines('');
                            }} 
                            className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition shadow-sm flex items-center gap-2"
                          >
                            <Pill size={16} /> Write Prescription
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>

      {/* ================= PROFILE MODAL ================= */}
      <AnimatePresence>
        {showProfileModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">My Profile</h2>
                <button onClick={() => setShowProfileModal(false)} className="text-gray-400 dark:text-slate-500 hover:text-gray-600 dark:hover:text-slate-300"><X size={24} /></button>
              </div>
              <form onSubmit={handleProfileSave} className="p-6 space-y-4">
                {profileMsg && <p className="text-blue-600 dark:text-blue-400 text-sm font-medium">{profileMsg}</p>}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-bold text-gray-700 dark:text-slate-300">First Name</label>
                    <input 
                      type="text" 
                      value={profileData.first_name} 
                      onChange={e => setProfileData({...profileData, first_name: e.target.value})} 
                      className="w-full mt-1 p-2 border border-gray-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-900 text-gray-900 dark:text-white" 
                    />
                  </div>
                  <div>
                    <label className="text-sm font-bold text-gray-700 dark:text-slate-300">Last Name</label>
                    <input 
                      type="text" 
                      value={profileData.last_name} 
                      onChange={e => setProfileData({...profileData, last_name: e.target.value})} 
                      className="w-full mt-1 p-2 border border-gray-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-900 text-gray-900 dark:text-white" 
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 dark:text-slate-300">Specialization</label>
                  <input 
                    type="text" 
                    value={profileData.specialization} 
                    onChange={e => setProfileData({...profileData, specialization: e.target.value})} 
                    className="w-full mt-1 p-2 border border-gray-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-900 text-gray-900 dark:text-white" 
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 dark:text-slate-300">License Number</label>
                  <input 
                    type="text" 
                    value={profileData.license_number} 
                    onChange={e => setProfileData({...profileData, license_number: e.target.value})} 
                    className="w-full mt-1 p-2 border border-gray-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-900 text-gray-900 dark:text-white" 
                  />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-bold hover:bg-blue-700 transition">
                  Save Changes
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= PRESCRIPTION MODAL ================= */}
      <AnimatePresence>
        {isPrescriptionModalOpen && selectedAppointment && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
              <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center bg-emerald-50 dark:bg-emerald-900/20">
                <div>
                  <h2 className="text-xl font-bold text-emerald-800 dark:text-emerald-400">Write Prescription</h2>
                  <p className="text-sm text-emerald-600 dark:text-emerald-500">For {selectedAppointment.patient?.user?.first_name}</p>
                </div>
                <button onClick={() => setIsPrescriptionModalOpen(false)} className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200"><X size={24} /></button>
              </div>
              <form onSubmit={handlePrescriptionSave} className="p-6 space-y-4">
                <div>
                  <label className="text-sm font-bold text-gray-700 dark:text-slate-300">Diagnosis / Reason</label>
                  <input 
                    type="text" 
                    required 
                    value={prescReason} 
                    onChange={e => setPrescReason(e.target.value)} 
                    className="w-full mt-1 p-2 border border-gray-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-slate-900 text-gray-900 dark:text-white" 
                    placeholder="e.g., Seasonal Flu" 
                  />
                </div>
                <div>
                  <label className="text-sm font-bold text-gray-700 dark:text-slate-300">Medicines & Instructions</label>
                  <textarea 
                    required 
                    rows={4} 
                    value={prescMedicines} 
                    onChange={e => setPrescMedicines(e.target.value)} 
                    className="w-full mt-1 p-2 border border-gray-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500 bg-white dark:bg-slate-900 text-gray-900 dark:text-white" 
                    placeholder="1. Paracetamol 500mg - 2x daily&#10;2. Vitamin C - 1x daily"
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-emerald-600 text-white py-2.5 rounded-lg font-bold hover:bg-emerald-700 transition flex justify-center items-center gap-2">
                  <Pill size={18} /> Save & Mark Completed
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      
    </div>
  );
}