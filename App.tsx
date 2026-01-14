
import React, { useState, useEffect } from 'react';
import { AppRoute, User, Transaction, AppSettings, AppTask } from './types';
import Home from './components/Home';
import AdsPage from './components/AdsPage';
import WithdrawPage from './components/WithdrawPage';
import TasksPage from './components/TasksPage';
import Leaderboard from './components/Leaderboard';
import AdminPanel from './components/AdminPanel';
import Navbar from './components/Navbar';

const App: React.FC = () => {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(AppRoute.HOME);
  const [user, setUser] = useState<User>({
    id: 123456,
    username: "User",
    balance: 0,
    adsWatched: 0,
    lastClaim: new Date().toISOString(),
    isPremium: false,
    isAdmin: false,
  });
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [tasks, setTasks] = useState<AppTask[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    adsgramBlockId: "4567", // Default placeholder
    adReward: 0.50,
    taskReward: 5.00,
    minWithdraw: 10.00
  });

  useEffect(() => {
    const savedUser = localStorage.getItem('earn_user');
    const savedTrans = localStorage.getItem('earn_trans');
    const savedSettings = localStorage.getItem('earn_settings');
    const savedTasks = localStorage.getItem('earn_tasks');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedTrans) setTransactions(JSON.parse(savedTrans));
    if (savedSettings) setSettings(JSON.parse(savedSettings));
    if (savedTasks) setTasks(JSON.parse(savedTasks));

    const tg = (window as any).Telegram;
    if (tg?.WebApp) {
      tg.WebApp.ready();
      tg.WebApp.expand();
      const tgUser = tg.WebApp.initDataUnsafe?.user;
      if (tgUser) {
        setUser(prev => ({
          ...prev,
          username: tgUser.username || tgUser.first_name || "User",
          id: tgUser.id
        }));
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('earn_user', JSON.stringify(user));
    localStorage.setItem('earn_trans', JSON.stringify(transactions));
    localStorage.setItem('earn_settings', JSON.stringify(settings));
    localStorage.setItem('earn_tasks', JSON.stringify(tasks));
  }, [user, transactions, settings, tasks]);

  const addEarning = (amount: number, type: 'earning' | 'task' = 'earning') => {
    setUser(prev => ({
      ...prev,
      balance: prev.balance + amount,
      adsWatched: type === 'earning' ? prev.adsWatched + 1 : prev.adsWatched
    }));
    
    const newTrans: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      amount,
      type,
      status: 'completed',
      date: new Date().toISOString()
    };
    setTransactions(prev => [newTrans, ...prev]);
  };

  const requestWithdrawal = (amount: number, method: string, number: string) => {
    if (user.balance >= amount) {
      setUser(prev => ({ ...prev, balance: prev.balance - amount }));
      const newTrans: Transaction = {
        id: Math.random().toString(36).substr(2, 9),
        amount,
        type: 'withdrawal',
        status: 'pending',
        method,
        number,
        date: new Date().toISOString()
      };
      setTransactions(prev => [newTrans, ...prev]);
      return true;
    }
    return false;
  };

  const submitTask = (appName: string) => {
    const newTask: AppTask = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      username: user.username,
      appName,
      reward: settings.taskReward,
      status: 'pending',
      date: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTransactionStatus = (id: string, status: 'paid' | 'rejected') => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  const approveTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && task.status === 'pending') {
      setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'approved' } : t));
      addEarning(task.reward, 'task');
    }
  };

  const renderContent = () => {
    switch (activeRoute) {
      case AppRoute.HOME:
        return <Home user={user} transactions={transactions} onNavigate={setActiveRoute} />;
      case AppRoute.APP_DOWNLOAD:
        return (
          <TasksPage 
            user={user} 
            tasks={tasks} 
            onTaskSubmit={submitTask} 
            onAdComplete={() => addEarning(settings.adReward)}
            reward={settings.taskReward} 
            blockId={settings.adsgramBlockId}
          />
        );
      case AppRoute.WITHDRAW:
        return <WithdrawPage user={user} onWithdraw={requestWithdrawal} minWithdraw={settings.minWithdraw} />;
      case AppRoute.LEADERBOARD:
        return <Leaderboard />;
      case AppRoute.ADMIN:
        return (
          <AdminPanel 
            transactions={transactions} 
            tasks={tasks} 
            settings={settings}
            onUpdateSettings={setSettings}
            onApproveWithdraw={updateTransactionStatus}
            onApproveTask={approveTask}
          />
        );
      default:
        return <Home user={user} transactions={transactions} onNavigate={setActiveRoute} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white font-sans max-w-lg mx-auto shadow-2xl overflow-hidden relative">
      <main className="flex-grow pb-24 overflow-y-auto">
        {renderContent()}
      </main>
      <Navbar activeRoute={activeRoute} setRoute={setActiveRoute} isAdmin={user.isAdmin} />
    </div>
  );
};

export default App;
