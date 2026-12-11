'use client';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Star, MapPin, Search, ArrowRight, Stethoscope, User } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import axios from 'axios';

const specialties = ['All', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology'];

function DoctorImage({ src, alt }: { src: string | null; alt: string }) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-300 dark:text-slate-600 transition-colors">
        <User size={48} strokeWidth={1} />
        <span className="text-xs mt-2 font-medium">No Photo</span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      onError={() => setHasError(true)}
      className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500" 
    />
  );
}

export default function DoctorsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSpec, setActiveSpec] = useState('All');
  const [allDoctors, setAllDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const isValidToken = token && token.split('.').length === 3;

    if (isValidToken) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const isExpired = payload.exp * 1000 < Date.now();
        if (isExpired) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
        } else {
          setIsLoggedIn(true);
        }
      } catch {
        localStorage.removeItem('access_token');
      }
    }

    axios.get('https://medicare-app-zzys.onrender.com/api/doctors/')
      .then(res => {
        const formattedDoctors = res.data.map((doc: any) => {
         let imageUrl = doc.user.profile_picture;
          if (!imageUrl) {
             imageUrl = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400"; // Fallback image if no URL
            }

          return {
            id: doc.id,
            name: `Dr. ${doc.user.first_name} ${doc.user.last_name}`,
            spec: doc.specialization,
            rating: '5.0',
            reviews: 0,
            location: 'Phnom Penh',
            img: imageUrl || null,
          };
        });
        setAllDoctors(formattedDoctors);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching doctors:", err);
        setLoading(false);
      });
  }, []);

  const filteredDoctors = allDoctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpec = activeSpec === 'All' || 
    doc.spec.toLowerCase().includes(activeSpec.toLowerCase().slice(0, -1)) || 
    activeSpec.toLowerCase().includes(doc.spec.toLowerCase());
    return matchesSearch && matchesSpec;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans flex flex-col transition-colors">
      <Navbar />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-24 md:pt-32 pb-20">
        
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">
            Find Your Specialist
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-lg mx-auto px-4">
            Search from our network of highly qualified medical professionals.
          </p>
        </motion.div>

        {/* 
          FIXED: The sticky search bar. 
          I changed `top-20` to `top-24` so it sits perfectly below the Navbar.
        */}
       <div className="bg-white dark:bg-slate-800 p-3 md:p-4 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 mb-6 md:mb-8 transition-colors">
          <div className="relative mb-3">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400 dark:text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search by doctor's name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition text-sm shadow-sm"
            />
          </div>

          <div className="relative">
            <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1">
              {specialties.map((spec) => (
                <button
                  key={spec}
                  onClick={() => setActiveSpec(spec)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition flex-shrink-0 ${
                    activeSpec === spec 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200 dark:shadow-none' 
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {spec}
                </button>
              ))}
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white dark:from-slate-800 to-transparent pointer-events-none md:hidden"></div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20 text-blue-600 dark:text-blue-400 font-semibold animate-pulse">
            Loading doctors...
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 transition-colors">
            <Stethoscope size={48} className="mx-auto mb-4 text-slate-300 dark:text-slate-600" />
            <p className="text-lg font-medium text-slate-700 dark:text-white">No doctors found</p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Try adjusting your search or filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredDoctors.map((d, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-slate-800 rounded-2xl p-3 shadow-sm hover:shadow-xl transition-all border border-slate-100 dark:border-slate-700 group flex flex-col"
              >
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden mb-4 bg-slate-100 dark:bg-slate-900">
                  <DoctorImage src={d.img} alt={d.name} />
                  <div className="absolute top-2 right-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-2 py-1 rounded-md flex items-center gap-1 text-[11px] font-bold text-slate-800 dark:text-slate-200 shadow-sm z-10">
                    <Star size={12} className="text-yellow-400 fill-yellow-400" /> {d.rating}
                  </div>
                </div>

                <div className="px-1 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{d.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-semibold text-xs mt-1 uppercase tracking-wide">{d.spec}</p>
                  
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs mb-4 mt-2">
                    <MapPin size={14} /> {d.location}
                  </div>

                  <Link 
                    href={isLoggedIn ? `/book?doctorId=${d.id}` : "/login"} 
                    className="w-full py-2.5 mt-auto bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white dark:hover:text-white transition-all duration-300 active:scale-[0.98]"
                  >
                    Book Appointment <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}