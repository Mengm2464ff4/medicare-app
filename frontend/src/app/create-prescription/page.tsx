'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, FileText, Pill } from 'lucide-react';

export default function CreatePrescription() {
  const [appointments, setAppointments] = useState([]);
  const [medicines, setMedicines] = useState([]);
  const [selectedAppointment, setSelectedAppointment] = useState('');
  const [selectedMedicines, setSelectedMedicines] = useState<string[]>([]);
  const [instructions, setInstructions] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (!token) { router.push('/login'); return; }
    const headers = { Authorization: `Bearer ${token}` };
    
    Promise.all([
       axios.get('https://medicare-app-zzys.onrender.com/api/appointments/', { headers }),
       axios.get('https://medicare-app-zzys.onrender.com/api/medicines/', { headers })
    ]).then(([resA, resM]) => {
      setAppointments(resA.data);
      setMedicines(resM.data);
    }).catch(() => router.push('/login'));
  }, [router]);

  const handleCheckboxChange = (medicineId: string) => {
    if (selectedMedicines.includes(medicineId)) {
      setSelectedMedicines(selectedMedicines.filter(id => id !== medicineId));
    } else {
      setSelectedMedicines([...selectedMedicines, medicineId]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    const token = localStorage.getItem('access_token');
    
    try {
      await axios.post('https://medicare-app-zzys.onrender.com/api/prescriptions/', {
        appointment: selectedAppointment,
        medicines: selectedMedicines,
        instructions: instructions
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      setSuccess('Prescription created successfully!');
      setTimeout(() => {
        router.push('/doctor-dashboard');
      }, 2000);
    } catch (err: any) { 
      setError('Failed to create prescription. Please check your inputs.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pt-10 pb-20">
      <div className="max-w-2xl mx-auto px-6">
        
        {/* Back Button & Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="mb-8"
        >
          <Link href="/doctor-dashboard" className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium mb-6 transition">
            <ArrowLeft size={18} /> Back to Dashboard
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-3">
            <div className="bg-blue-100 text-blue-600 p-2 rounded-xl">
              <FileText size={28} />
            </div>
            Write Prescription
          </h1>
          <p className="text-gray-500 mt-2">Fill out the details below to generate a new prescription for your patient.</p>
        </motion.div>

        {/* Form Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8"
        >
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm font-medium border border-red-100">
              {error}
            </motion.div>
          )}
          {success && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-green-50 text-green-600 p-4 rounded-xl mb-6 text-sm font-medium border border-green-100 flex items-center gap-2">
              <CheckCircle2 size={18} /> {success}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Select Appointment */}
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700">Select Patient Appointment</label>
              <select
                value={selectedAppointment}
                onChange={(e) => setSelectedAppointment(e.target.value)}
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition text-gray-900 font-medium"
                required
              >
                <option value="">-- Choose an appointment --</option>
                {appointments.map((a: any) => (
                  <option key={a.id} value={a.id}>
                    {a.patient?.user?.first_name} {a.patient?.user?.last_name} - {new Date(a.appointment_date).toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            {/* Select Medicines */}
            <div>
              <label className="block mb-3 text-sm font-bold text-gray-700">Select Medicines</label>
              {medicines.length === 0 ? (
                <p className="text-sm text-gray-500 bg-gray-50 p-4 rounded-xl">No medicines available. Add them in Django Admin.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-60 overflow-y-auto p-1">
                  {medicines.map((m: any) => (
                    <label 
                      key={m.id} 
                      className={`flex items-center space-x-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedMedicines.includes(String(m.id)) 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-100 bg-white hover:border-gray-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        value={m.id}
                        checked={selectedMedicines.includes(String(m.id))}
                        onChange={() => handleCheckboxChange(String(m.id))}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                      />
                      <div className="flex items-center gap-2">
                        <Pill size={16} className={selectedMedicines.includes(String(m.id)) ? "text-blue-600" : "text-gray-400"} />
                        <span className="text-gray-900 font-semibold text-sm">
                          {m.name} <span className="text-gray-500 font-normal">(${m.price})</span>
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Instructions */}
            <div>
              <label className="block mb-2 text-sm font-bold text-gray-700">Instructions</label>
              <textarea
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition text-gray-900 font-medium"
                rows={4}
                placeholder="e.g., Take 1 pill twice a day after meals. Drink plenty of water."
                required
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 transition font-bold shadow-lg shadow-blue-200 text-lg flex justify-center items-center gap-2 transform hover:-translate-y-0.5"
            >
              Create Prescription
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}