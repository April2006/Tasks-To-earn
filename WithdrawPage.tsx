
import React, { useState } from 'react';
import { User } from '../types';
import { Smartphone, Send, Wallet, AlertCircle, Info } from 'lucide-react';

interface Props {
  user: User;
  onWithdraw: (amount: number, method: string, number: string) => boolean;
  minWithdraw: number;
}

const WithdrawPage: React.FC<Props> = ({ user, onWithdraw, minWithdraw }) => {
  const [method, setMethod] = useState<'Bkash' | 'Nagad' | 'Rocket'>('Bkash');
  const [number, setNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = parseFloat(amount);
    
    if (isNaN(val) || val < minWithdraw) {
        setStatus({ type: 'error', msg: `সর্বনিম্ন উইথড্রয়াল ৳ ${minWithdraw}` });
        return;
    }

    if (val > user.balance) {
        setStatus({ type: 'error', msg: 'পর্যাপ্ত ব্যালেন্স নেই' });
        return;
    }

    if (number.length < 11) {
        setStatus({ type: 'error', msg: 'সঠিক নাম্বার দিন' });
        return;
    }

    const success = onWithdraw(val, method, number);
    if (success) {
        setStatus({ type: 'success', msg: 'রিকোয়েস্ট সফলভাবে জমা হয়েছে' });
        setAmount('');
        setNumber('');
    }
  };

  return (
    <div className="p-4 space-y-6">
      <div className="pt-4">
        <h2 className="text-2xl font-black">উইথড্রয়াল</h2>
        <p className="text-slate-400 text-xs">সঠিক তথ্য দিয়ে রিকোয়েস্ট পাঠান</p>
      </div>

      <div className="bg-slate-800 p-5 rounded-3xl border border-slate-700 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">আপনার বর্তমান ব্যালেন্স</p>
          <p className="text-2xl font-black text-blue-500">৳ {user.balance.toFixed(2)}</p>
        </div>
        <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-blue-500 transition-all duration-700 ease-out" 
            style={{ width: `${Math.min(100, (user.balance / minWithdraw) * 100)}%` }}
          />
        </div>
        <p className="text-[9px] text-slate-500 mt-3 flex items-center gap-1">
          <Info size={10} /> উইথড্র করার জন্য কমপক্ষে ৳ {minWithdraw} প্রয়োজন।
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-3 gap-2">
          {(['Bkash', 'Nagad', 'Rocket'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMethod(m)}
              className={`py-3 rounded-xl border text-[11px] font-black transition-all ${
                method === m ? 'border-blue-500 bg-blue-500/10 text-blue-400' : 'border-slate-700 bg-slate-800 text-slate-500'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="relative">
            <Smartphone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="tel"
              placeholder="নাম্বার (যেমন: 017...)"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-blue-500 outline-none"
            />
          </div>

          <div className="relative">
            <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="number"
              placeholder="টাকার পরিমাণ"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl py-4 pl-12 pr-4 text-sm focus:border-blue-500 outline-none"
            />
          </div>
        </div>

        {status && (
          <div className={`p-4 rounded-xl flex items-center gap-3 border ${
            status.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-red-500/10 border-red-500/20 text-red-400'
          }`}>
            <AlertCircle size={18} />
            <p className="text-xs font-bold">{status.msg}</p>
          </div>
        )}

        <button 
          type="submit"
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-md shadow-2xl shadow-blue-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          রিকোয়েস্ট পাঠান <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default WithdrawPage;
