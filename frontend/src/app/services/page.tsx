'use client';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Stethoscope, Pill, HeartPulse, TestTube, Syringe, Eye, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const services = [
  { icon: <Stethoscope size={32} />, title: 'General Checkup', desc: 'Comprehensive health assessments to keep your vitals in check.' },
  { icon: <Pill size={32} />, title: 'Pharmacy', desc: 'Get digital prescriptions and order medicines directly to your door.' },
  { icon: <HeartPulse size={32} />, title: 'Emergency Care', desc: '24/7 emergency services with state-of-the-art facilities.' },
  { icon: <TestTube size={32} />, title: 'Lab Tests', desc: 'Accurate and fast blood work and diagnostic testing.' },
  { icon: <Syringe size={32} />, title: 'Vaccinations', desc: 'Complete immunization and vaccine administration for all ages.' },
  { icon: <Eye size={32} />, title: 'Eye Care', desc: 'Vision tests, prescription glasses, and professional eye exams.' },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans pt-32 pb-0">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 mb-24">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          className="text-center mb-16"
        >
          <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">
            What We Offer
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Our Medical Services
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            We offer a comprehensive range of healthcare services to meet all your medical needs, powered by the latest technology.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition border border-gray-100 group"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">{s.desc}</p>
              
              <Link href="/login" className="text-blue-600 font-bold text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
                Book Service <ArrowRight size={16} />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="mt-20 bg-blue-600 rounded-3xl p-12 text-center text-white shadow-2xl shadow-blue-200 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <h2 className="text-3xl font-extrabold mb-4 relative z-10">Need a specific treatment?</h2>
          <p className="text-blue-100 mb-8 relative z-10 max-w-xl mx-auto">Contact our support team to find the right specialist for your needs.</p>
          <Link href="/contact" className="inline-block px-8 py-3 bg-white text-blue-600 font-bold rounded-xl hover:bg-gray-50 transition shadow-lg relative z-10">
            Contact Us
          </Link>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}