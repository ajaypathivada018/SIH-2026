import React, { useState } from 'react';
import { useMunicipal } from '../../context/MunicipalContext';
import {
  ShieldAlert,
  Receipt,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  QrCode,
  Lock,
  Check,
  X,
  Calendar
} from 'lucide-react';

export const ViolationsPage: React.FC = () => {
  const { fines, violations, payFine } = useMunicipal();
  // Filter for mock citizen property PROP-12-8090
  const citizenPropertyId = 'PROP-12-8090';
  const myFines = fines.filter(f => f.propertyId === citizenPropertyId);
  const myViolations = violations.filter(v => v.propertyId === citizenPropertyId);

  // Combine them if needed, or just show fines as the primary action items and violations as history.
  // The original UI showed "violations" which had an optional fineAmount. We will map fines to this structure.
  
  const [payingFineId, setPayingFineId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card'>('upi');
  const [upiId, setUpiId] = useState('ramesh@upi');
  const [processing, setProcessing] = useState(false);
  const [paidReceipt, setPaidReceipt] = useState<string | null>(null);

  const payingFine = myFines.find(f => f.id === payingFineId);

  const handlePayFineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    setTimeout(() => {
      if (payingFineId) {
        payFine(payingFineId);
        setPaidReceipt(`TXN-SW-${Math.floor(1000000 + Math.random() * 9000000)}`);
      }
      setProcessing(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-r from-red-800 via-rose-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center space-x-2 text-red-200 text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldAlert className="w-4 h-4" />
            <span>Compliance Record</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Violations & Penalties</h1>
          <p className="text-red-100 mt-2 text-sm max-w-xl">
            Review reported violations for your property. Pay outstanding fines promptly to avoid daily escalation charges.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {myFines.length === 0 && myViolations.length === 0 && (
          <div className="bg-emerald-50 rounded-3xl p-8 border border-emerald-100 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-emerald-900 mb-2">Clean Record</h3>
            <p className="text-emerald-700 font-medium text-sm">You have no violations or outstanding fines.</p>
          </div>
        )}

        {myFines.map((fine) => (
          <div key={fine.id} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-md transition duration-300">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
              <div className="md:col-span-8 p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="font-mono text-xs font-bold px-3 py-1 bg-red-50 text-red-800 rounded-full border border-red-100">
                        {fine.violationNumber}
                      </span>
                      {fine.fineStatus === 'PAID' ? (
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold rounded-full flex items-center space-x-1">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>PAID IN FULL</span>
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-red-100 text-red-800 text-[10px] font-extrabold rounded-full flex items-center space-x-1 animate-pulse">
                          <AlertCircle className="w-3 h-3" />
                          <span>PAYMENT PENDING</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900">{fine.violationType}</h3>
                    <div className="flex items-center space-x-2 text-slate-500 text-sm font-medium mt-1">
                      <Calendar className="w-4 h-4" />
                      <span>Imposed: {fine.imposedDate}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-sm text-slate-700 font-medium">Fine Notice from Ward Member based on collector submission.</p>
                </div>
              </div>

              <div className="md:col-span-4 bg-slate-50 p-6 sm:p-8 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-200/80">
                <div className="text-center mb-6">
                  <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Total Fine</div>
                  <div className="text-4xl font-black text-slate-900">₹{fine.fineAmount}</div>
                  {fine.fineStatus !== 'PAID' && <div className="text-xs font-bold text-red-600 mt-2">Due Date: {fine.dueDate}</div>}
                </div>

                {fine.fineStatus !== 'PAID' ? (
                  <button
                    onClick={() => setPayingFineId(fine.id)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-slate-900/20 transition flex items-center justify-center space-x-2"
                  >
                    <Receipt className="w-5 h-5" />
                    <span>Pay Fine Now</span>
                  </button>
                ) : (
                  <div className="bg-emerald-100 border border-emerald-200 rounded-xl p-4 text-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                    <div className="text-sm font-bold text-emerald-900">Payment Successful</div>
                    <div className="text-xs font-mono text-emerald-700 mt-1">Paid: {fine.paidDate}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {payingFineId && payingFine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="bg-slate-900 p-6 text-white relative">
              <button
                onClick={() => { setPayingFineId(null); setPaidReceipt(null); }}
                className="absolute top-6 right-6 p-1 bg-white/10 hover:bg-white/20 rounded-full transition"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Fine Payment</div>
              <div className="text-xl font-extrabold">{payingFine.violationNumber}</div>
              <div className="text-3xl font-black mt-4">₹{payingFine.fineAmount}</div>
            </div>

            {paidReceipt ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-2xl font-black text-slate-900">Payment Successful</h3>
                  <p className="text-sm text-slate-500 font-medium mt-1">Your fine has been cleared.</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="text-xs text-slate-400 uppercase font-bold mb-1">Transaction ID</div>
                  <div className="text-sm font-mono font-bold text-slate-900">{paidReceipt}</div>
                </div>
                <button
                  onClick={() => { setPayingFineId(null); setPaidReceipt(null); }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition mt-4"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handlePayFineSubmit} className="p-6 space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-900">Select Payment Method</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`flex flex-col items-center p-4 rounded-2xl border-2 transition ${paymentMethod === 'upi' ? 'border-slate-900 bg-slate-50' : 'border-slate-100 hover:border-slate-300 bg-white'}`}
                    >
                      <QrCode className={`w-6 h-6 mb-2 ${paymentMethod === 'upi' ? 'text-slate-900' : 'text-slate-400'}`} />
                      <span className={`text-sm font-bold ${paymentMethod === 'upi' ? 'text-slate-900' : 'text-slate-500'}`}>UPI</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`flex flex-col items-center p-4 rounded-2xl border-2 transition ${paymentMethod === 'card' ? 'border-slate-900 bg-slate-50' : 'border-slate-100 hover:border-slate-300 bg-white'}`}
                    >
                      <CreditCard className={`w-6 h-6 mb-2 ${paymentMethod === 'card' ? 'text-slate-900' : 'text-slate-400'}`} />
                      <span className={`text-sm font-bold ${paymentMethod === 'card' ? 'text-slate-900' : 'text-slate-500'}`}>Card</span>
                    </button>
                  </div>
                </div>

                {paymentMethod === 'upi' ? (
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      required
                      placeholder="username@upi"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-slate-900/50"
                    />
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700">Card Number</label>
                      <input type="text" required placeholder="XXXX XXXX XXXX XXXX" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900/50" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">Expiry</label>
                        <input type="text" required placeholder="MM/YY" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900/50" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">CVV</label>
                        <input type="password" required placeholder="***" maxLength={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900/50" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <Lock className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                  <p className="text-[10px] font-medium text-slate-500 leading-relaxed">
                    Payments are securely processed via municipal gateway. A convenience fee of ₹0.00 applies.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={processing}
                  className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center shadow-lg shadow-slate-900/20"
                >
                  {processing ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <span>Pay ₹{payingFine.fineAmount}</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
