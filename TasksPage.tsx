
import React, { useState } from 'react';
import { User, AppTask } from '../types';
import { AppWindow, Download, Upload, Clock, Camera, Loader2, Play, Gift } from 'lucide-react';
import AdsPage from './AdsPage';

interface Props {
  user: User;
  tasks: AppTask[];
  onTaskSubmit: (appName: string) => void;
  onAdComplete: () => void;
  reward: number;
  blockId: string;
}

const TasksPage: React.FC<Props> = ({ user, tasks, onTaskSubmit, onAdComplete, reward, blockId }) => {
  const [submitting, setSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'video' | 'download'>('video');

  const availableApps = [
    { name: "Telegram X", link: "#", desc: "সবচেয়ে ফাস্ট টেলিগ্রাম অ্যাপ" },
    { name: "Binance App", link: "#", desc: "ক্রিপ্টো এবং পেমেন্ট অ্যাপ" },
    { name: "Pocket FM", link: "#", desc: "অডিও স্টোরি অ্যাপ" }
  ];

  const handleTaskSubmit = (name: string) => {
    setSubmitting(true);
    setTimeout(() => {
      onTaskSubmit(name);
      setSubmitting(false);
      setCurrentStep(null);
    }, 2500);
  };

  return (
    <div className="p-4 space-y-6">
      <div className="text-center space-y-2 pt-4">
        <h2 className="text-2xl font-black">অ্যাপ ডাউনলোড করে ইনকাম</h2>
        <p className="text-slate-400 text-sm">ভিডিও দেখুন অথবা অ্যাপ ডাউনলোড করে আয় করুন</p>
      </div>

      <div className="flex bg-slate-800 p-1 rounded-2xl gap-1 border border-slate-700 shadow-inner">
        <button 
          onClick={() => setActiveTab('video')}
          className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${activeTab === 'video' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-500'}`}
        >
          <Play size={14} fill={activeTab === 'video' ? "currentColor" : "none"} /> ভিডিও অ্যাড
        </button>
        <button 
          onClick={() => setActiveTab('download')}
          className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${activeTab === 'download' ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/40' : 'text-slate-500'}`}
        >
          <Download size={14} /> অ্যাপ ডাউনলোড
        </button>
      </div>

      {activeTab === 'video' ? (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
           <AdsPage onAdComplete={onAdComplete} blockId={blockId} />
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          {currentStep ? (
            <div className="bg-slate-800 p-6 rounded-[2rem] border border-slate-700 space-y-6 text-center animate-in zoom-in duration-300">
              <div className="w-16 h-16 rounded-full bg-purple-600/20 flex items-center justify-center mx-auto">
                <Camera className="text-purple-500" size={32} />
              </div>
              <div>
                <h3 className="font-bold text-lg">{currentStep} ডাউনলোড করুন</h3>
                <p className="text-xs text-slate-400">অ্যাপটি ইন্সটল করে ওপেন করার একটি স্ক্রিনশট এখানে আপলোড করুন।</p>
              </div>
              
              <div className="border-2 border-dashed border-slate-700 rounded-2xl p-8 bg-slate-900/50">
                 <Upload className="mx-auto text-slate-600 mb-2" />
                 <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Select Screenshot</p>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => setCurrentStep(null)}
                  className="flex-1 py-3 rounded-xl bg-slate-700 font-bold text-sm"
                >
                  পিছনে
                </button>
                <button 
                  onClick={() => handleTaskSubmit(currentStep)}
                  disabled={submitting}
                  className="flex-[2] py-3 rounded-xl bg-purple-600 font-bold text-sm flex items-center justify-center gap-2"
                >
                  {submitting ? <Loader2 className="animate-spin" size={18} /> : 'সাবমিট করুন'}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-3">
                {availableApps.map((app, idx) => {
                  const isPending = tasks.some(t => t.userId === user.id && t.appName === app.name && t.status === 'pending');
                  const isDone = tasks.some(t => t.userId === user.id && t.appName === app.name && t.status === 'approved');

                  return (
                    <div key={idx} className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 flex justify-between items-center transition-all hover:bg-slate-800 group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center border border-white/5">
                          <AppWindow className="text-purple-400" size={24} />
                        </div>
                        <div>
                          <p className="font-bold text-sm">{app.name}</p>
                          <p className="text-[10px] text-slate-500">{app.desc}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-black text-purple-400 mb-2">৳ {reward.toFixed(2)}</p>
                        {isDone ? (
                          <span className="text-[9px] bg-green-500/20 text-green-400 px-3 py-1 rounded-lg font-black tracking-tighter uppercase">সফল ✅</span>
                        ) : isPending ? (
                          <span className="text-[9px] bg-amber-500/20 text-amber-400 px-3 py-1 rounded-lg font-black tracking-tighter flex items-center gap-1 uppercase">
                            <Clock size={10} /> পেন্ডিং
                          </span>
                        ) : (
                          <button 
                            onClick={() => setCurrentStep(app.name)}
                            className="text-[10px] bg-purple-600 text-white px-4 py-1.5 rounded-lg font-black active:scale-95 transition-all shadow-lg shadow-purple-900/20"
                          >
                            ডাউনলোড
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="bg-amber-500/5 p-5 rounded-3xl border border-amber-500/10 flex items-start gap-4">
                <div className="p-2 bg-amber-500/20 rounded-xl">
                  <Gift className="text-amber-500" size={20} />
                </div>
                <div className="space-y-1">
                   <h4 className="text-amber-500 font-black text-xs uppercase tracking-widest">কিভাবে ইনকাম করবেন?</h4>
                   <p className="text-[10px] text-slate-400 leading-relaxed">
                    অ্যাপ ডাউনলোড বাটনে ক্লিক করে স্ক্রিনশট সাবমিট করুন। এডমিন চেক করার পর আপনার ব্যালেন্সে টাকা যোগ হবে। ফেক ছবি দিলে আইডি ব্যান করা হবে।
                   </p>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default TasksPage;
