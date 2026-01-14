
import React from 'react';
import { Trophy, Medal, User as UserIcon } from 'lucide-react';

const Leaderboard: React.FC = () => {
  const topUsers = [
    { name: "Rakib Ahmed", earned: 450, ads: 900 },
    { name: "Jasim Uddin", earned: 380, ads: 760 },
    { name: "Mehedi Hasan", earned: 310, ads: 620 },
    { name: "Sumaiya Akter", earned: 290, ads: 580 },
    { name: "Abir Hossain", earned: 240, ads: 480 },
    { name: "Tanvir Sadek", earned: 210, ads: 420 },
    { name: "Fahim Shahriar", earned: 195, ads: 390 },
  ];

  return (
    <div className="p-4 space-y-6">
      <div className="flex flex-col items-center gap-2 pt-4">
        <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center border-2 border-amber-500/50">
          <Trophy className="text-amber-500" size={32} />
        </div>
        <h2 className="text-2xl font-bold">লিডারবোর্ড</h2>
        <p className="text-slate-400 text-sm">এই মাসের সেরা আয়কারীগণ</p>
      </div>

      <div className="bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
        {topUsers.map((user, index) => (
          <div 
            key={index} 
            className={`flex items-center justify-between p-4 border-b border-slate-700 last:border-0 ${index < 3 ? 'bg-white/5' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className="w-8 flex justify-center font-black text-slate-500 italic">
                {index === 0 ? <Medal className="text-amber-400" /> : index === 1 ? <Medal className="text-slate-400" /> : index === 2 ? <Medal className="text-amber-700" /> : `#${index + 1}`}
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                <UserIcon size={20} className="text-slate-400" />
              </div>
              <div>
                <p className="font-bold text-sm">{user.name}</p>
                <p className="text-[10px] text-slate-500">{user.ads} টি অ্যাড দেখা হয়েছে</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-blue-500">৳ {user.earned}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
