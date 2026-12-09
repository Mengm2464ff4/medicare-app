'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User, FileText, CheckCircle2 } from 'lucide-react';

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      router.push('/login');
      return;
    }
    // Fetch doctors list from LIVE Render backend
    axios.get('https://medicare-app-zzys.onrender.com/api/doctors/', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setDoctors(res.data));
  }, [router]);

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const token = localStorage.getItem('access_token');
    
    try {
      // Book appointment on LIVE Render backend
      await axios.post('https://medicare-app-zzys.onrender.com/api/appointments/', {
        doctor_id: selectedDoctor, 
        appointment_date: new Date(date).toISOString(),
        reason: reason,
        status: 'Pending'
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setSuccess('Appointment booked successfully! Redirecting...');
      setTimeout(() => {
        router.push('/dashboard');
      }, 2000);
    } catch (err: any) {
      console.error(err.response?.data);
      setError(err.response?.data?.error || 'Something went wrong while booking.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 font-sans pt-10 pb-20 transition-colors">
      <div className="max-w-2xl mx-auto px-6">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-8"
        >
          <Link href="/dashboard" className="inline-flex items-center gap-2 text-gray-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 font-medium mb-6 transition">
            <ArrowLeft size={18} /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white flex items-center gap-3">
            <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-2 rounded-xl">
              <Calendar size={28} />
            </div>
            Book Appointment
          </h1>
          <p className="text-gray-500 dark:text-slate-400 mt-2">Select a doctor and choose a time that works for you.</p>
        </motion.div>

        {/* Form Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-gray-200/50 dark:shadow-black/50 border border-gray-100 dark:border-slate-700 p-8"
        >
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-4 rounded-xl mb-6 text-sm font-medium border border-red-100 dark:border-red-900">
              {error}
            </motion.div>
          )}
          {success && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-4 rounded-xl mb-6 text-sm font-medium border border-green-100 dark:border-green-900 flex items-center gap-2">
              <CheckCircle2 size={18} /> {success}
            </motion.div>
          )}

          <form onSubmit={handleBooking} className="space-y-6">
            
            {/* Select Doctor */}
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-slate-300">Select Doctor</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={20} className="text-gray-400 dark:text-slate-500" />
                </div>
                <select
                  value={selectedDoctor}
                  onChange={(e) => setSelectedDoctor(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition text-gray-900 dark:text-white font-medium appearance-none"
                  required
                >
                  <option value="">-- Choose a Doctor --</option>
                  {doctors.map((doc: any) => (
                    <option key={doc.id} value={doc.id}>
                      Dr. {doc.user?.first_name} {doc.user?.last_name} ({doc.specialization})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Date & Time */}
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-slate-300">Date & Time</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Clock size={20} className="text-gray-400 dark:text-slate-500" />
                </div>
                <input
                  type="datetime-local"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition text-gray-900 dark:text-white font-medium"
                  required
                />
              </div>
            </div>

            {/* Reason */}
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700 dark:text-slate-300">Reason for Visit</label>
              <div className="relative">
                <div className="absolute top-4 left-4 pointer-events-none">
                  <FileText size={20} className="text-gray-400 dark:text-slate-500" />
                </div>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white dark:focus:bg-slate-900 outline-none transition text-gray-900 dark:text-white font-medium"
                  rows={4}
                  placeholder="Describe your symptoms..."
                  required
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition font-bold shadow-lg shadow-blue-200 dark:shadow-none text-lg flex justify-center items-center gap-2 transform hover:-translate-y-0.5"
            >
              Confirm Booking
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}