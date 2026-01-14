
import React from 'react';
import { AppRoute } from '../types';
import { Home, Play, Wallet, Trophy, Shield, AppWindow } from 'lucide-react';

interface Props {
  activeRoute: AppRoute;
  setRoute: (route: AppRoute) => void;
  isAdmin: boolean;
}

const Navbar: React.FC<Props> = ({ activeRoute, setRoute, isAdmin }) => {
  const navItems = [
    { route: AppRoute.HOME, icon: Home, label: 'হোম' },
    { route: AppRoute.APP_DOWNLOAD, icon: AppWindow, label: 'ইনকাম' },
    { route: AppRoute.WITHDRAW, icon: Wallet, label: 'উইথড্র' },
    { route: AppRoute.LEADERBOARD, icon: Trophy, label: 'সেরা' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-lg mx-auto bg-slate-900/90 backdrop-blur-xl border-t border-slate-800 h-20 flex items-center justify-around px-2 z-50">
      {navItems.map((item) => (
        <button
          key={item.route}
          onClick={() => setRoute(item.route)}
          className={`flex flex-col items-center gap-1 transition-all duration-300 relative ${
            activeRoute === item.route ? 'text-blue-500 scale-105' : 'text-slate-500'
          }`}
        >
          {activeRoute === item.route && <div className="absolute -top-1 w-8 h-0.5 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50" />}
          <item.icon size={22} strokeWidth={activeRoute === item.route ? 3 : 2} />
          <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navbar;
