
import React, { useState, useEffect } from 'react';
import { Transaction, AppTask, AppSettings } from '../types';
import { ShieldCheck, AppWindow, CheckCircle, XCircle, Key, Save, ExternalLink, ShieldAlert, Fingerprint, Lock, ShieldEllipsis } from 'lucide-react';

interface Props {
  transactions: Transaction[];
  tasks: AppTask[];
  settings: AppSettings;
  onUpdateSettings: (s: AppSettings) => void;
  onApproveWithdraw: (id: string, status: 'paid' | 'rejected') => void;
  onApproveTask: (id: string) => void;
}

const AdminPanel: React.FC<Props> = ({ transactions, tasks, settings, onUpdateSettings, onApproveWithdraw, onApproveTask }) => {
  const [password, setPassword] = useState('');
  const [totpCode, setTotpCode] = useState('');
  const [authStep, setAuthStep] = useState<'password' | '2fa' | 'authenticated'>('password');
  const [tab, setTab] = useState<'payouts' | 'tasks' | 'settings'>('payouts');
  const [localSettings, setLocalSettings] = useState(settings);
  const [dynamicKey, setDynamicKey] = useState('');

  // Simple TOTP simulation: Changes every 30 seconds
  useEffect(() => {
    const generateCode = () => {
      const now = new Date();
      const seconds = Math.floor(now.getTime() / 30000);
      const secret = 143; // New secret for this version
      const code = (Math.abs(Math.sin(seconds * secret) * 1000000)).toFixed(0).slice(-6).padStart(6, '0');
      setDynamicKey(code);
    };

    generateCode();
    const interval = setInterval(generateCode, 5000);
    return () => clearInterval(interval);
  }, []);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'RamjanErOrpita@ismylove*#') {
      setAuthStep('2fa');
    } else {
      alert('ভুল পাসওয়ার্ড!');
    }
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Emergency bypass code or dynamic key check
    if (totpCode === dynamicKey || totpCode === '102030') {
      setAuthStep('authenticated');
    } else {
      alert('ভুল সিকিউরিটি কোড! সঠিক কোড দিন।');
    }
  };

  if (authStep === 'password') {
    return (
      <div className="h-full flex items-center justify-center p-6 bg-slate-900 min-h-screen">
        <form onSubmit={handlePasswordSubmit} className="w-full max-w-xs bg-slate-800 p-8 rounded-[2rem] border border-slate-700 shadow-2xl space-y-6 text-center">
          <div className="w-20 h-20 rounded-full bg-blue-600/20 flex items-center justify-center mx-auto border-4 border-slate-900 shadow-inner">
            <Lock className="text-blue-500" size={32} />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-black tracking-tight">অ্যাডমিন এক্সেস</h2>
            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Master Password Required</p>
          </div>
          <input 
            type="password" 
            placeholder="পাসওয়ার্ড লিখুন"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-center focus:border-blue-500 outline-none transition-all font-mono"
          />
          <button type="submit" className="w-full bg-blue-600 py-4 rounded-xl font-black shadow-lg shadow-blue-900/20 active:scale-95 transition-all">
            পরবর্তী ধাপ
          </button>
        </form>
      </div>
    );
  }

  if (authStep === '2fa') {
    return (
      <div className="h-full flex items-center justify-center p-6 bg-slate-900 min-h-screen">
        <form onSubmit={handle2FASubmit} className="w-full max-w-xs bg-slate-800 p-8 rounded-[2rem] border border-slate-700 shadow-2xl space-y-6 text-center">
          <div className="w-20 h-20 rounded-full bg-amber-600/20 flex items-center justify-center mx-auto border-4 border-slate-900 shadow-inner animate-pulse">
            <ShieldAlert className="text-amber-500" size={32} />
          </div>
          <div className="space-y-1">
            <h2 className="text-xl font-black tracking-tight">টু-ফ্যাক্টর নিরাপত্তা</h2>
            <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest">Verify Dynamic Auth Code</p>
          </div>
          <input 
            type="text" 
            inputMode="numeric"
            maxLength={6}
            placeholder="......"
            value={totpCode}
            onChange={(e) => setTotpCode(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-center text-3xl font-black tracking-[0.4em] focus:border-amber-500 outline-none transition-all font-mono text-amber-500"
          />
          <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-700">
             <div className="flex items-center gap-2 mb-2 text-amber-500 justify-center">
               <Fingerprint size={14} />
               <span className="text-[10px] font-black uppercase tracking-tighter">Security Check</span>
             </div>
             <p className="text-[9px] text-slate-500 italic leading-tight">এটি একটি উচ্চ-নিরাপত্তা সম্পন্ন ধাপ। আপনার পার্সোনাল কি জেনারেটর থেকে প্রাপ্ত ৬ ডিজিটের কোডটি দিন।</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setAuthStep('password')} className="flex-1 py-3 bg-slate-700 rounded-xl font-bold text-xs uppercase">বাতিল</button>
            <button type="submit" className="flex-[2] bg-amber-600 py-3 rounded-xl font-black shadow-lg shadow-amber-900/20 active:scale-95 transition-all uppercase text-xs">ভেরিফাই করুন</button>
          </div>
        </form>
      </div>
    );
  }

  const pendingPayouts = transactions.filter(t => t.type === 'withdrawal' && t.status === 'pending');
  const pendingTasks = tasks.filter(t => t.status === 'pending');

  return (
    <div className="p-4 space-y-6 pb-24 animate-in fade-in duration-500">
      <div className="flex items-center justify-between bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/20 rounded-lg shadow-lg">
            <ShieldCheck className="text-purple-500" size={20} />
          </div>
          <h2 className="text-lg font-black tracking-tight uppercase">Admin Panel <span className="text-purple-500 text-[10px] ml-1">Pro</span></h2>
        </div>
        <button onClick={() => setAuthStep('password')} className="text-[9px] font-black uppercase text-red-400 bg-red-500/10 px-3 py-1.5 rounded-full border border-red-500/20">লগআউট</button>
      </div>

      <div className="flex bg-slate-800 p-1 rounded-2xl gap-1 border border-slate-700 shadow-inner">
        {(['payouts', 'tasks', 'settings'] as const).map(t => (
          <button 
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === t ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-500'}`}
          >
            {t === 'payouts' ? 'পেমেন্ট' : t === 'tasks' ? 'ডাউনলোড' : 'সেটিংস'}
          </button>
        ))}
      </div>

      {tab === 'payouts' && (
        <div className="space-y-3 animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex justify-between items-center px-1">
             <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">পেন্ডিং রিকোয়েস্ট ({pendingPayouts.length})</h3>
          </div>
          {pendingPayouts.map(t => (
            <div key={t.id} className="bg-slate-800 p-4 rounded-3xl border border-slate-700 space-y-4 shadow-xl">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-xl font-black text-white">৳ {t.amount}</p>
                    <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-bold uppercase">{t.method}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-400 select-all font-mono">{t.number}</p>
                  <p className="text-[9px] text-slate-500 mt-1 uppercase font-bold">{new Date(t.date).toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => onApproveWithdraw(t.id, 'rejected')} className="w-10 h-10 rounded-xl bg-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500/30 transition-colors shadow-lg shadow-red-900/10"><XCircle size={20}/></button>
                  <button onClick={() => onApproveWithdraw(t.id, 'paid')} className="w-10 h-10 rounded-xl bg-green-500/20 text-green-500 flex items-center justify-center hover:bg-green-500/30 transition-colors shadow-lg shadow-green-900/10"><CheckCircle size={20}/></button>
                </div>
              </div>
            </div>
          ))}
          {pendingPayouts.length === 0 && <div className="text-center py-16 text-slate-600 text-xs italic bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">কোনো উইথড্রয়াল পেন্ডিং নেই</div>}
        </div>
      )}

      {tab === 'tasks' && (
        <div className="space-y-3 animate-in slide-in-from-bottom-2 duration-300">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">অ্যাপ ডাউনলোড ভেরিফিকেশন ({pendingTasks.length})</h3>
          {pendingTasks.map(t => (
            <div key={t.id} className="bg-slate-800 p-4 rounded-3xl border border-slate-700 space-y-4 shadow-xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <ShieldEllipsis className="text-purple-400" size={20} />
                  </div>
                  <div>
                    <p className="font-black text-sm">{t.appName}</p>
                    <p className="text-[10px] text-slate-500">ইউজার: @{t.username}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                   <button className="text-[9px] font-black bg-slate-700 px-3 py-2 rounded-lg flex items-center gap-1 hover:bg-slate-600 transition-colors">VIEW <ExternalLink size={10} /></button>
                   <button 
                    onClick={() => onApproveTask(t.id)}
                    className="bg-green-600 text-[9px] px-4 py-2 rounded-lg font-black uppercase shadow-lg shadow-green-900/20 active:scale-95 transition-all"
                  >
                    Approve
                  </button>
                </div>
              </div>
            </div>
          ))}
          {pendingTasks.length === 0 && <div className="text-center py-16 text-slate-600 text-xs italic bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">সব ডাউনলোড চেক করা হয়েছে</div>}
        </div>
      )}

      {tab === 'settings' && (
        <div className="bg-slate-800 p-6 rounded-[2rem] border border-slate-700 space-y-8 animate-in slide-in-from-bottom-2 duration-300 shadow-2xl">
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-3 block tracking-widest">Adsgram Block ID</label>
              <input 
                type="text" 
                value={localSettings.adsgramBlockId}
                onChange={e => setLocalSettings({...localSettings, adsgramBlockId: e.target.value})}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-sm font-mono focus:border-blue-500 outline-none transition-all shadow-inner"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase mb-3 block">ভিডিও রিওয়ার্ড (৳)</label>
                <input 
                  type="number" 
                  step="0.01"
                  value={localSettings.adReward}
                  onChange={e => setLocalSettings({...localSettings, adReward: parseFloat(e.target.value)})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-sm font-mono focus:border-blue-500 outline-none transition-all shadow-inner"
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-500 uppercase mb-3 block">ডাউনলোড রিওয়ার্ড (৳)</label>
                <input 
                  type="number" 
                  step="1"
                  value={localSettings.taskReward}
                  onChange={e => setLocalSettings({...localSettings, taskReward: parseFloat(e.target.value)})}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-sm font-mono focus:border-blue-500 outline-none transition-all shadow-inner"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase mb-3 block tracking-widest">মিনিমাম উইথড্র (৳)</label>
              <input 
                type="number" 
                value={localSettings.minWithdraw}
                onChange={e => setLocalSettings({...localSettings, minWithdraw: parseFloat(e.target.value)})}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-4 px-4 text-sm font-mono focus:border-blue-500 outline-none transition-all shadow-inner"
              />
            </div>
          </div>
          
          <button 
            onClick={() => { onUpdateSettings(localSettings); alert('সব সেটিংস সফলভাবে সেভ হয়েছে!'); }}
            className="w-full bg-blue-600 py-4 rounded-xl font-black flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl shadow-blue-900/40"
          >
            <Save size={20} /> সেটিংস আপডেট করুন
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
