'use client';

import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';

import CheckoutForm from './CheckoutForm';
import Toast from '../components/Toast';

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''
);

type Invoice = {
  id: number;
  total_amount: number;
  is_paid: boolean;
  created_at?: string;
};

type ToastState = { message: string; type: 'success' | 'error' } | null;

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [clientSecret, setClientSecret] = useState('');
  const [initializingPayment, setInitializingPayment] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);
  const router = useRouter();

  const fetchInvoices = useCallback(() => {
    const token = localStorage.getItem('access_token');
    if (!token) {
      router.push('/login');
      return;
    }
    setLoading(true);
    axios
      .get('https://medicare-app-zzys.onrender.com/api/invoices/', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setInvoices(res.data))
      .catch(() => router.push('/login'))
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  const handlePayClick = async (invoice: Invoice) => {
    setInitializingPayment(true);
    setSelectedInvoice(invoice);
    const token = localStorage.getItem('access_token');

    try {
      const res = await axios.post(
        `https://medicare-app-zzys.onrender.com/api/payments/${invoice.id}/create-intent/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setClientSecret(res.data.clientSecret);
    } catch {
      setToast({
        message: 'Failed to initialize payment. The invoice may already be paid.',
        type: 'error',
      });
      setSelectedInvoice(null);
    } finally {
      setInitializingPayment(false);
    }
  };

  const closeModal = () => {
    setSelectedInvoice(null);
    setClientSecret('');
  };

  // const handlePaymentSuccess = async () => {
  //   closeModal();
  //   const token = localStorage.getItem('access_token');
    
  //   // 🚨 TEMPORARY FIX: Update the invoice status in Django manually
  //   if (selectedInvoice) {
  //     try {
  //       await axios.patch(`http://127.0.0.1:8000/api/invoices/${selectedInvoice.id}/`, 
  //         { is_paid: true },
  //         { headers: { Authorization: `Bearer ${token}` } }
  //       );
  //     } catch (err) {
  //       console.error("Failed to update invoice status:", err);
  //     }
  //   }

  //   setToast({ message: 'Payment completed successfully!', type: 'success' });
  //   fetchInvoices();
  // };


    const handlePaymentSuccess = async () => {
    closeModal();
    const token = localStorage.getItem('access_token');
    
    // ✅ Tell Django the payment was successful
    if (selectedInvoice) {
      try {
        await axios.patch(
          `https://medicare-app-zzys.onrender.com/api/invoices/${selectedInvoice.id}/`, 
          { is_paid: true }, // Update the database!
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        console.error("Failed to update invoice status", err);
      }
    }

    setToast({ message: 'Payment completed successfully!', type: 'success' });
    fetchInvoices(); // Refresh the list to show "Paid"
  };

  const unpaidCount = invoices.filter((i) => !i.is_paid).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-900 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 md:mb-10">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Invoices
            </h1>
            <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 mt-1">
              {unpaidCount > 0
                ? `You have ${unpaidCount} unpaid invoice${unpaidCount > 1 ? 's' : ''}.`
                : 'All your invoices are settled.'}
            </p>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2 md:px-5 md:py-2.5 rounded-xl transition font-medium shadow-sm w-full sm:w-auto"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Dashboard
          </Link>
        </div>

        {/* Content Card */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          {loading ? (
            <div className="p-4 md:p-6 space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-16 md:h-14 bg-slate-100 dark:bg-slate-700 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : invoices.length === 0 ? (
            <div className="p-10 md:p-16 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-slate-400 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">No invoices yet</h3>
              <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm md:text-base">When you receive an invoice, it will appear here.</p>
            </div>
          ) : (
            <>
              {/* DESKTOP TABLE */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
                      <th className="text-left py-3.5 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Invoice</th>
                      <th className="text-left py-3.5 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                      <th className="text-left py-3.5 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                      <th className="text-right py-3.5 px-6 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                    {invoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-700/50 transition-colors">
                        <td className="py-4 px-6">
                          <div className="font-semibold text-slate-900 dark:text-white">#{inv.id}</div>
                          {inv.created_at && (
                            <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                              {new Date(inv.created_at).toLocaleDateString()}
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-6 font-medium text-slate-900 dark:text-white">
                          ${Number(inv.total_amount).toFixed(2)}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                              inv.is_paid 
                                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:ring-emerald-800' 
                                : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:ring-amber-800'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${inv.is_paid ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                            {inv.is_paid ? 'Paid' : 'Unpaid'}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          {!inv.is_paid ? (
                            <button
                              onClick={() => handlePayClick(inv)}
                              className="inline-flex items-center gap-2 bg-slate-900 dark:bg-slate-700 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition shadow-sm active:scale-95"
                            >
                              Pay Now
                            </button>
                          ) : (
                            <span className="text-sm text-slate-400 dark:text-slate-500">—</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARDS */}
              <div className="md:hidden divide-y divide-slate-100 dark:divide-slate-700">
                {invoices.map((inv) => (
                  <div key={inv.id} className="p-4 flex flex-col gap-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-slate-900 dark:text-white text-base">Invoice #{inv.id}</div>
                        {inv.created_at && (
                          <div className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                            {new Date(inv.created_at).toLocaleDateString()}
                          </div>
                        )}
                      </div>
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          inv.is_paid 
                            ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:ring-emerald-800' 
                            : 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:ring-amber-800'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${inv.is_paid ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        {inv.is_paid ? 'Paid' : 'Unpaid'}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mt-1">
                      <div className="text-lg font-bold text-slate-900 dark:text-white">
                        ${Number(inv.total_amount).toFixed(2)}
                      </div>
                      {!inv.is_paid && (
                        <button
                          onClick={() => handlePayClick(inv)}
                          className="bg-slate-900 dark:bg-slate-700 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-600 transition shadow-sm active:scale-95"
                        >
                          Pay Now
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Payment Modal */}
      {(selectedInvoice || initializingPayment) && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-end md:items-center justify-center z-50 animate-[fadeIn_0.15s_ease-out]"
          onClick={closeModal}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-t-3xl md:rounded-3xl shadow-2xl w-full max-w-md relative flex flex-col overflow-hidden animate-[slideUp_0.2s_ease-out] max-h-[90vh] md:max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 md:px-6 py-4 md:py-5 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center bg-white dark:bg-slate-800 sticky top-0 z-10">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Complete payment</h2>
                {selectedInvoice && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    Invoice #{selectedInvoice.id} ·{' '}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      ${Number(selectedInvoice.total_amount).toFixed(2)}
                    </span>
                  </p>
                )}
              </div>
              <button
                onClick={closeModal}
                aria-label="Close"
                className="w-9 h-9 flex items-center justify-center rounded-full text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-white transition bg-slate-50 dark:bg-slate-900"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-5 md:p-6 overflow-y-auto pb-safe">
              {initializingPayment || !clientSecret ? (
                <div className="flex flex-col items-center justify-center py-10 gap-3">
                  <div className="w-8 h-8 border-2 border-slate-200 dark:border-slate-700 border-t-slate-900 dark:border-t-white rounded-full animate-spin" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">Preparing secure checkout…</p>
                </div>
              ) : (
                <Elements
                  stripe={stripePromise}
                  options={{
                    clientSecret,
                    appearance: {
                      theme: 'stripe',
                      variables: {
                        colorPrimary: '#0f172a',
                        borderRadius: '10px',
                        fontFamily: 'system-ui, sans-serif',
                      },
                    },
                  }}
                >
                  <CheckoutForm
                    amount={selectedInvoice!.total_amount}
                    onSuccess={handlePaymentSuccess}
                  />
                </Elements>
              )}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}