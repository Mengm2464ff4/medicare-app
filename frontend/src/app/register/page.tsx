'use client';
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import { motion } from 'framer-motion';
import { Activity, Lock, User, Mail, ArrowRight, Eye, EyeOff, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(""); // 👈 New state for success message
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(""); // Clear previous success message
    setLoading(true);

    try {
      await axios.post("https://medicare-app-zzys.onrender.com/api/users/register/", {
        username,
        email,
        password,
        role: "patient"
      });

      // 👈 SHOW SUCCESS MESSAGE
      setSuccess("Account created successfully! Redirecting to login...");
      
      // Wait 3 seconds, then redirect
      setTimeout(() => {
        router.push("/login");
      }, 3000);

    } catch (err: any) {
      if (err.response?.data) {
        setError(JSON.stringify(err.response.data));
      } else {
        setError("Failed to register. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      
      {/* Left Side - Image & Branding */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 0.8 }}
        className="hidden lg:flex lg:w-1/2 relative bg-blue-900 overflow-hidden"
      >
        <div className="absolute inset-0 bg-blue-900/40 z-10 mix-blend-multiply"></div>
        <img 
          src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200" 
          alt="Hospital" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 flex flex-col justify-between p-16 w-full text-white">
          <Link href="/" className="text-3xl font-extrabold flex items-center gap-3">
            <div className="bg-white text-blue-700 p-2 rounded-xl shadow-lg">
              <Activity size={28} strokeWidth={3} />
            </div>
            MediCare
          </Link>
          
          <div>
            <h1 className="text-5xl font-extrabold leading-tight mb-6">
              Join Us Today.
            </h1>
            <p className="text-blue-100 text-lg max-w-md">
              Create your free account to book appointments, manage prescriptions, and pay bills securely.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-md bg-white p-10 rounded-3xl shadow-2xl shadow-gray-200/50 border border-gray-100"
        >
          <div className="lg:hidden flex justify-center mb-8">
            <Link href="/" className="text-2xl font-extrabold text-blue-700 flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-md">
                <Activity size={20} strokeWidth={3} />
              </div>
              MediCare
            </Link>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Create Account</h2>
            <p className="text-gray-500 font-medium">Start managing your health today</p>
          </div>

          {/* 👈 SHOW ERROR */}
          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm font-semibold text-center border border-red-100">
              {error}
            </motion.div>
          )}

          {/* 👈 SHOW SUCCESS MESSAGE */}
          {success && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-50 text-green-700 p-4 rounded-xl mb-6 text-sm font-semibold text-center border border-green-200 flex items-center justify-center gap-2">
              <CheckCircle2 size={18} />
              {success}
            </motion.div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={20} className="text-gray-400" />
                </div>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition text-gray-900 font-medium"
                  placeholder="Choose a username"
                  required
                  disabled={!!success} // Disable if success
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={20} className="text-gray-400" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition text-gray-900 font-medium"
                  placeholder="you@example.com"
                  required
                  disabled={!!success}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1 ml-1">
                * Please use a valid email if you want password reset links.
              </p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock size={20} className="text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition text-gray-900 font-medium"
                  placeholder="Create a strong password"
                  required
                  disabled={!!success}
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            
            <button
              type="submit"
              disabled={loading || !!success}
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-bold shadow-lg shadow-blue-200 flex justify-center items-center gap-2 mt-4 transform hover:-translate-y-0.5 disabled:opacity-70"
            >
              {loading ? 'Creating...' : (success ? 'Success!' : (
                <>Sign Up <ArrowRight size={18} /></>
              ))}
            </button>
          </form>
          
          <p className="text-center text-gray-500 font-medium mt-6">
            Already have an account? <Link href="/login" className="text-blue-600 font-bold hover:underline">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}