'use client';
import Link from 'next/link';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { motion } from 'framer-motion';
import { 
  ArrowRight, Activity, ShieldCheck, HeartPulse, Star, CheckCircle2, 
  UserPlus, CalendarDays, CreditCard 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 font-sans overflow-hidden transition-colors">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="pt-32 pb-20 px-6 w-full flex flex-col-reverse md:flex-row items-center gap-12 mt-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
          className="md:w-1/2"
        >
          <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase border border-blue-100 dark:border-blue-800 flex items-center gap-2 w-max">
            <Activity size={14} /> Welcome to MediCare
          </span>
  <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mt-6 mb-6">
  Healthcare Made <br />
  <span className="text-blue-600 dark:text-blue-400">
    Simple & Secure
  </span>
</h1>
          <p className="text-lg text-gray-600 dark:text-slate-400 mb-8 leading-relaxed">
            Experience world-class healthcare from the comfort of your home. Book appointments, consult top doctors, and manage your health records seamlessly.
          </p>
          <div className="flex gap-4">
            <Link href="/login" className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-xl shadow-blue-200 dark:shadow-none transition transform hover:-translate-y-1 flex items-center gap-2">
              Book Appointment <ArrowRight size={18} />
            </Link>
            <Link href="/services" className="px-8 py-4 bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 font-bold rounded-xl border-2 border-gray-100 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition">
              Our Services
            </Link>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/2 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-teal-50 dark:from-blue-900/40 dark:to-teal-900/40 rounded-3xl transform rotate-3 scale-105"></div>
          <img 
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" 
            alt="Doctor" 
            className="relative rounded-3xl shadow-2xl object-cover h-[500px] w-full"
          />
        </motion.div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="bg-blue-900 dark:bg-slate-950 py-16 mt-10 transition-colors">
         <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3 className="text-4xl font-extrabold mb-2">10K+</h3>
            <p className="text-blue-200 font-medium">Happy Patients</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <h3 className="text-4xl font-extrabold mb-2">50+</h3>
            <p className="text-blue-200 font-medium">Expert Doctors</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="text-4xl font-extrabold mb-2">24/7</h3>
            <p className="text-blue-200 font-medium">Emergency Care</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
            <h3 className="text-4xl font-extrabold mb-2">100%</h3>
            <p className="text-blue-200 font-medium">Secure Payments</p>
          </motion.div>
        </div>
      </section>

      {/* 3. HOW IT WORKS SECTION */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">How It Works</h2>
            <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">Get started with MediCare in three simple steps.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 dark:bg-slate-800 -z-10 -translate-y-1/2"></div>

            {/* Step 1 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-gray-50 dark:border-slate-700 text-center relative z-10">
              <div className="w-20 h-20 mx-auto bg-blue-600 text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-blue-200 dark:shadow-none border-8 border-white dark:border-slate-900">
                <UserPlus size={32} />
              </div>
              <div className="text-blue-600 dark:text-blue-400 font-bold text-sm mb-2">STEP 01</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Create Account</h3>
              <p className="text-gray-600 dark:text-slate-400">Sign up for free and create your secure patient profile in seconds.</p>
            </motion.div>

            {/* Step 2 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-gray-50 dark:border-slate-700 text-center relative z-10">
              <div className="w-20 h-20 mx-auto bg-blue-600 text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-blue-200 dark:shadow-none border-8 border-white dark:border-slate-900">
                <CalendarDays size={32} />
              </div>
              <div className="text-blue-600 dark:text-blue-400 font-bold text-sm mb-2">STEP 02</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Book Appointment</h3>
              <p className="text-gray-600 dark:text-slate-400">Choose your preferred doctor, pick a date, and book your visit online.</p>
            </motion.div>

            {/* Step 3 */}
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-gray-50 dark:border-slate-700 text-center relative z-10">
              <div className="w-20 h-20 mx-auto bg-blue-600 text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-blue-200 dark:shadow-none border-8 border-white dark:border-slate-900">
                <CreditCard size={32} />
              </div>
              <div className="text-blue-600 dark:text-blue-400 font-bold text-sm mb-2">STEP 03</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Consult & Pay</h3>
              <p className="text-gray-600 dark:text-slate-400">Meet your doctor online or in-person, and pay your bill securely.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="py-24 bg-gray-50 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">Why Choose MediCare?</h2>
            <p className="text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">We provide the best medical experience with top-tier technology and care.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-8 rounded-3xl bg-white dark:bg-slate-800 hover:shadow-xl transition border border-gray-100 dark:border-slate-700">
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Secure Records</h3>
              <p className="text-gray-600 dark:text-slate-400">Your medical data is encrypted and protected with bank-level security.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="p-8 rounded-3xl bg-white dark:bg-slate-800 hover:shadow-xl transition border border-gray-100 dark:border-slate-700">
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                <HeartPulse size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Expert Doctors</h3>
              <p className="text-gray-600 dark:text-slate-400">Access to highly qualified specialists across all medical fields.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="p-8 rounded-3xl bg-white dark:bg-slate-800 hover:shadow-xl transition border border-gray-100 dark:border-slate-700">
              <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Easy Booking</h3>
              <p className="text-gray-600 dark:text-slate-400">Book your appointments online in seconds without waiting in lines.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS (REVIEWS) */}
      <section className="py-24 bg-blue-50 dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-4">What Our Patients Say</h2>
            <p className="text-gray-600 dark:text-slate-400">Real reviews from real people who trust us with their health.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-700">
                <div className="flex gap-1 text-yellow-400 mb-4">
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                  <Star fill="currentColor" size={20} />
                </div>
                <p className="text-gray-600 dark:text-slate-400 mb-6 italic">"MediCare completely changed how I manage my health. Booking appointments is incredibly fast, and the doctors are amazing."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-200 dark:bg-blue-900/50 rounded-full flex items-center justify-center font-bold text-blue-700 dark:text-blue-300">JD</div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">John Doe</h4>
                    <p className="text-xs text-gray-500 dark:text-slate-400">Patient</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION (CTA) */}
      <section className="py-20 bg-white dark:bg-slate-950 transition-colors">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-blue-600 dark:bg-blue-800 rounded-3xl p-12 text-center text-white shadow-2xl shadow-blue-200 dark:shadow-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 translate-y-1/2"></div>
            
            <h2 className="text-4xl font-extrabold mb-6 relative z-10">Ready to prioritize your health?</h2>
            <p className="text-blue-100 mb-8 text-lg relative z-10 max-w-2xl mx-auto">Join thousands of patients who have switched to smarter, easier healthcare with MediCare.</p>
            <Link href="/login" className="inline-block px-10 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition shadow-lg relative z-10">
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <Footer />

    </div>
  );
}