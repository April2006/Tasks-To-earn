
import React, { useEffect, useState } from 'react';
import { User, Transaction, AppRoute } from '../types';
import { Wallet, Play, Quote, AppWindow, Sparkles } from 'lucide-react';
import { getMotivationalQuote } from '../services/geminiService';

interface Props {
  user: User;
  transactions: Transaction[];
  onNavigate: (route: AppRoute) => void;
}

const Home: React.FC<Props> = ({ user, transactions, onNavigate }) => {
  const [quote, setQuote] = useState("লোড হচ্ছে...");
  const [tapCount, setTapCount] = useState(0);

  useEffect(() => {
    getMotivationalQuote(user.username).then(setQuote);
  }, [user.username]);

  const handleAdminTrigger = () => {
    const nextCount = tapCount + 1;
    setTapCount(nextCount);
    if (nextCount >= 9) {
      onNavigate(AppRoute.ADMIN);
      setTapCount(0);
    }
    // Optional: Reset count after 2 seconds of inactivity
    setTimeout(() => setTapCount(0), 3000);
  };

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <div onClick={handleAdminTrigger} className="cursor-default select-none active:scale-[0.99] transition-transform">
          <h1 className="text-xl font-bold tracking-tight">EarnTask <span className="text-blue-500">Pro</span></h1>
          <p className="text-slate-400 text-xs">স্বাগতম, {user.username}!</p>
        </div>
        <div className="flex items-center gap-2">
            <span className="text-[10px] bg-slate-800 px-3 py-1 rounded-full text-slate-500 border border-slate-700">ID: {user.id}</span>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Wallet size={80} />
        </div>
        <p className="text-blue-100 text-xs mb-1 font-medium">আপনার ব্যালেন্স</p>
        <h2 className="text-4xl font-black mb-4 tracking-tighter">৳ {user.balance.toFixed(2)}</h2>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-blue-100 text-[10px] uppercase font-bold opacity-80">অ্যাড দেখা হয়েছে</p>
            <p className="text-xl font-black">{user.adsWatched}</p>
          </div>
          <button 
            onClick={() => onNavigate(AppRoute.WITHDRAW)}
            className="bg-white text-blue-700 px-5 py-2 rounded-xl font-black text-xs shadow-lg active:scale-95 transition-all"
          >
            উইথড্র
          </button>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm p-4 rounded-2xl flex items-start gap-4 border border-slate-700/50">
        <div className="mt-1">
          <Quote className="text-blue-400" size={18} />
        </div>
        <p className="text-xs italic text-slate-300 leading-relaxed">"{quote}"</p>
      </div>

      <div 
        onClick={() => onNavigate(AppRoute.APP_DOWNLOAD)}
        className="bg-gradient-to-r from-purple-600 to-indigo-600 p-5 rounded-3xl border border-white/10 flex items-center justify-between shadow-lg active:scale-[0.98] transition-all cursor-pointer group"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
            <Sparkles className="text-white animate-pulse" size={24} />
          </div>
          <div>
            <p className="font-black text-white text-lg">ইনকাম শুরু করুন</p>
            <p className="text-xs text-white/70">ভিডিও এবং অ্যাপ ডাউনলোড</p>
          </div>
        </div>
        <Play className="text-white opacity-50 group-hover:opacity-100 transition-opacity" fill="currentColor" size={24} />
      </div>

      <div>
        <h3 className="font-bold mb-3 text-slate-500 uppercase text-[10px] tracking-widest pl-1">সাম্প্রতিক লেনদেন</h3>
        <div className="space-y-2">
          {transactions.length > 0 ? (
            transactions.slice(0, 5).map((t) => (
              <div key={t.id} className="bg-slate-800/40 p-3 rounded-xl flex justify-between items-center border border-slate-700/50">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${t.type === 'earning' ? 'bg-green-500/10' : t.type === 'task' ? 'bg-purple-500/10' : 'bg-red-500/10'}`}>
                    {t.type === 'earning' ? <Play size={14} className="text-green-500" /> : t.type === 'task' ? <AppWindow size={14} className="text-purple-500" /> : <Wallet size={14} className="text-red-500" />}
                  </div>
                  <div>
                    <p className="text-[11px] font-bold">{t.type === 'earning' ? 'ভিডিও রিওয়ার্ড' : t.type === 'task' ? 'ডাউনলোড বোনাস' : 'উইথড্রয়াল'}</p>
                    <p className="text-[9px] text-slate-500">{new Date(t.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-black ${t.type === 'withdrawal' ? 'text-red-500' : 'text-green-500'}`}>
                    {t.type === 'withdrawal' ? '-' : '+'} ৳ {t.amount.toFixed(2)}
                  </p>
                  <p className={`text-[8px] uppercase font-black px-2 py-0.5 rounded-full inline-block ${
                    t.status === 'paid' ? 'bg-green-500/20 text-green-400' : 
                    t.status === 'completed' ? 'bg-blue-500/20 text-blue-400' : 
                    'bg-amber-500/20 text-amber-400'
                  }`}>
                    {t.status === 'paid' ? 'PAID' : t.status === 'completed' ? 'SUCCESS' : 'PENDING'}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-slate-600 py-4 text-xs">কোনো রেকর্ড নেই</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
