'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function MedicineManagement() {
  const [medicines, setMedicines] = useState([]);
  const [name, setName] = useState('');
  const [stock, setStock] = useState(0);
  const [price, setPrice] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  const fetchMedicines = () => {
    const token = localStorage.getItem('access_token');
    if (!token) { router.push('/login'); return; }
    
    axios.get('https://medicare-app-zzys.onrender.com/api/medicines/', { 
      headers: { Authorization: `Bearer ${token}` } 
    })
    .then(res => {
      setMedicines(res.data);
      setLoading(false);
    })
    .catch(() => {
      setLoading(false);
      router.push('/login');
    });
  };

  useEffect(() => {
    fetchMedicines();
  }, [router]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const token = localStorage.getItem('access_token');
    
    try {
      await axios.post('https://medicare-app-zzys.onrender.com/api/medicines/', {
        name, stock, price
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      // Reset form and refresh the list without reloading the page
      setName('');
      setStock(0);
      setPrice(0);
      fetchMedicines(); 
    } catch (err) {
      setError('Failed to add medicine. Make sure you are an Admin.');
    }
  };

  if (loading) return <div className="p-8 text-center text-xl font-semibold text-gray-600">Loading medicines...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl shadow-sm">
          <h1 className="text-2xl font-bold text-blue-600">Medicine Management</h1>
          <Link href="/dashboard" className="bg-gray-100 text-gray-700 hover:bg-gray-200 px-5 py-2 rounded-lg transition font-medium">
            Back to Dashboard
          </Link>
        </div>

        {/* Add Medicine Form */}
        <div className="bg-white p-6 rounded-xl shadow-sm mb-8">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Add New Medicine</h2>
          {error && <p className="text-red-500 bg-red-50 p-2 rounded mb-4 text-sm">{error}</p>}
          
          <form onSubmit={handleAdd} className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              placeholder="Medicine Name" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              className="border border-gray-300 p-3 rounded-lg flex-1 focus:ring-blue-500 focus:border-blue-500" 
              required 
            />
            <input 
              type="number" 
              placeholder="Stock" 
              value={stock || ''} 
              onChange={e => setStock(Number(e.target.value))} 
              className="border border-gray-300 p-3 rounded-lg w-full md:w-32 focus:ring-blue-500 focus:border-blue-500" 
              required 
            />
            <input 
              type="number" 
              placeholder="Price ($)" 
              value={price || ''} 
              onChange={e => setPrice(Number(e.target.value))} 
              className="border border-gray-300 p-3 rounded-lg w-full md:w-32 focus:ring-blue-500 focus:border-blue-500" 
              required 
            />
            <button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition font-medium shadow-sm"
            >
              Add
            </button>
          </form>
        </div>

        {/* Medicines Table */}
        <div className="bg-white p-6 rounded-xl shadow-sm overflow-x-auto">
          <h2 className="text-lg font-bold mb-4 text-gray-800">Medicine Inventory</h2>
          
          {medicines.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No medicines in stock.</p>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-600 text-sm">
                  <th className="py-3 px-4 font-semibold">ID</th>
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold">Stock</th>
                  <th className="py-3 px-4 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map((m: any) => (
                  <tr key={m.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                    <td className="py-4 px-4 text-gray-500">#{m.id}</td>
                    <td className="py-4 px-4 font-medium text-gray-800">{m.name}</td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${m.stock > 10 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {m.stock} in stock
                      </span>
                    </td>
                    <td className="py-4 px-4 font-medium text-blue-600">${m.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}