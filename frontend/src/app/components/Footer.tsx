'use client';
import Link from 'next/link';
import { Activity } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
        
        <div className="col-span-2">
          <Link href="/" className="text-2xl font-extrabold text-white flex items-center gap-2 mb-6">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-lg">
              <Activity size={20} strokeWidth={3} />
            </div>
            MediCare
          </Link>
          <p className="max-w-sm mb-6">Providing world-class healthcare services to ensure you and your family stay healthy and happy.</p>
          <p className="text-sm">&copy; 2026 MediCare Hospital System. All rights reserved.</p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link href="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link href="/services" className="hover:text-blue-400 transition">Services</Link></li>
            <li><Link href="/doctors" className="hover:text-blue-400 transition">Doctors</Link></li>
            <li><Link href="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Contact Us</h4>
          <ul className="space-y-2">
            <li>+1 (800) 123-4567</li>
            <li>support@medicare.com</li>
            <li>123 Health Avenue, Phnom Penh</li>
          </ul>
        </div>

      </div>
    </footer>
  );
}