
import React, { useState, useEffect } from 'react';
import { Play, Loader2, AlertCircle, CheckCircle2, Info } from 'lucide-react';

interface Props {
  onAdComplete: () => void;
  blockId: string;
}

const AdsPage: React.FC<Props> = ({ onAdComplete, blockId }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'completed' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const triggerAd = () => {
    setStatus('loading');
    setErrorMessage('');

    const tg = (window as any).Telegram?.WebApp;
    const adsgram = (window as any).Adsgram;

    if (adsgram && tg) {
      const AdController = adsgram.init({ blockId });
      
      AdController.show()
        .then(() => {
          setStatus('completed');
          onAdComplete();
          // ৩ সেকেন্ড পর আবার আইডিয়াল মুডে ফিরে যাবে যাতে ইউজার আবার দেখতে পারে
          setTimeout(() => setStatus('idle'), 3000);
        })
        .catch((result: any) => {
          console.error('Adsgram Error:', result);
          setStatus('error');
          setErrorMessage(result?.description || "অ্যাড লোড করা সম্ভব হয়নি।");
          setTimeout(() => setStatus('idle'), 3000);
        });
    } else {
      // ডেমো মোড (যদি SDK না থাকে)
      setTimeout(() => {
        setStatus('playing');
        setTimeout(() => {
          setStatus('completed');
          onAdComplete();
          setTimeout(() => setStatus('idle'), 3000);
        }, 5000);
      }, 1500);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col items-center justify-center text-center space-y-8 bg-slate-900 min-h-[80vh]">
      <div className="relative">
        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${
          status === 'playing' ? 'bg-blue-600 animate-pulse' : 
          status === 'completed' ? 'bg-green-500' : 'bg-slate-800'
        }`}>
          {status === 'loading' || status === 'playing' ? (
            <Loader2 className="animate-spin text-white" size={48} />
          ) : status === 'completed' ? (
            <CheckCircle2 className="text-white" size={48} />
          ) : (
            <Play className="text-blue-500 ml-2" fill="currentColor" size={48} />
          )}
        </div>
        
        {/* Progress bars like the user's screenshot */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-1 w-48">
          <div className={`h-1 flex-1 rounded-full ${status === 'playing' || status === 'completed' ? 'bg-blue-500' : 'bg-slate-700'}`}></div>
          <div className={`h-1 flex-1 rounded-full ${status === 'playing' || status === 'completed' ? 'bg-blue-500/50' : 'bg-slate-700'}`}></div>
          <div className={`h-1 flex-1 rounded-full ${status === 'completed' ? 'bg-blue-500' : 'bg-slate-700'}`}></div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-2xl font-black tracking-tight">
          {status === 'playing' ? 'অ্যাড চলছে...' : status === 'completed' ? 'অভিনন্দন!' : 'ভিডিও দেখে আয়'}
        </h2>
        <p className="text-slate-400 px-6 text-sm leading-relaxed max-w-xs mx-auto">
          {status === 'playing' ? 'অ্যাডটি সম্পূর্ণ দেখুন, স্লাইডগুলো শেষ না হওয়া পর্যন্ত বন্ধ করবেন না।' : 
           status === 'completed' ? 'আপনার রিওয়ার্ড ব্যালেন্সে যোগ করা হয়েছে।' : 
           'আপনার স্ক্রিনশটের মতো ভিডিও এবং স্টোরি অ্যাড দেখে টাকা আয় করুন।'}
        </p>
      </div>

      <div className="w-full max-w-xs space-y-4">
        {status === 'idle' && (
          <button 
            onClick={triggerAd}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl font-black text-lg shadow-xl shadow-blue-500/30 transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            অ্যাড প্লে করুন <Play size={22} fill="currentColor" />
          </button>
        )}

        {status === 'error' && (
          <div className="bg-red-500/10 p-4 rounded-2xl flex items-center gap-3 text-red-400 border border-red-500/20">
            <AlertCircle size={20} />
            <p className="text-xs font-bold uppercase">{errorMessage}</p>
          </div>
        )}
      </div>

      <div className="bg-blue-500/5 p-4 rounded-2xl border border-blue-500/10 flex gap-3 text-left">
        <Info className="text-blue-500 shrink-0" size={18} />
        <p className="text-[10px] text-slate-400 leading-tight">
          বিজ্ঞাপনদাতার দেওয়া ৩-৪টি স্লাইড সম্পূর্ণ দেখলে আপনি রিওয়ার্ড পাবেন। ভিডিওটি কেটে দিলে টাকা যোগ হবে না।
        </p>
      </div>
    </div>
  );
};

export default AdsPage;
