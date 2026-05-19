import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, Wallet, TrendingDown, TrendingUp, ChevronRight, Star } from 'lucide-react';
import { Transaction, Goal, Category, Page } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import * as LucideIcons from 'lucide-react';

interface DashboardProps {
  transactions: Transaction[];
  goals: Goal[];
  categories: Category[];
  user: { name: string; email: string } | null;
  onNavigate: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, goals, categories, user, onNavigate }) => {
  const [quote, setQuote] = useState('');
  
  useEffect(() => {
    fetch('/api/quote')
      .then(res => res.json())
      .then(data => setQuote(data.quote))
      .catch(() => setQuote('Setiap sen yang kamu simpan adalah investasi untuk masa depanmu! ✨'));
  }, []);

  const totalIncome = transactions
    .filter(t => t.type === 'INCOME')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const totalExpense = transactions
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const balance = totalIncome - totalExpense;

  const IconComponent = (name: string, props: any) => {
    const Icon = (LucideIcons as any)[name];
    return Icon ? <Icon {...props} /> : null;
  };

  return (
    <div className="p-6 pt-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-slate-400 text-sm font-medium">Selamat datang, ✨</h2>
          <h1 className="text-2xl font-bold text-slate-800">{user?.name || 'Bestie'}</h1>
        </div>
        <button className="w-12 h-12 glass-card flex items-center justify-center text-pink-deep relative">
          <Bell size={24} />
          <span className="absolute top-3 right-3 w-3 h-3 bg-red-400 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Quote Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-pink-soft/40 border border-pink-primary/20 p-4 rounded-3xl mb-8 flex items-start space-x-3"
      >
        <Star className="text-pink-deep fill-pink-primary shrink-0" size={20} />
        <p className="text-sm italic font-medium text-pink-deep tracking-wide leading-relaxed">
          "{quote}"
        </p>
      </motion.div>

      {/* Main Balance Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gradient-to-br from-pink-deep to-pink-primary p-8 rounded-[40px] shadow-xl shadow-pink-primary/30 text-white mb-8 relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center space-x-2 text-white/80 mb-2">
            <Wallet size={18} />
            <span className="text-sm font-medium">Total Saldo Kamu</span>
          </div>
          <h2 className="text-3xl font-bold mb-8">{formatCurrency(balance)}</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <div className="flex items-center space-x-1 text-xs text-white/80 mb-1">
                <TrendingUp size={14} />
                <span>Pemasukan</span>
              </div>
              <p className="font-semibold text-sm">{formatCurrency(totalIncome)}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <div className="flex items-center space-x-1 text-xs text-white/80 mb-1">
                <TrendingDown size={14} />
                <span>Pengeluaran</span>
              </div>
              <p className="font-semibold text-sm">{formatCurrency(totalExpense)}</p>
            </div>
          </div>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-pink-soft/20 rounded-full blur-xl" />
      </motion.div>

      {/* Savings Goal Shortcut */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800">Target Tabungan 🎯</h3>
          <button onClick={() => onNavigate('GOALS')} className="text-pink-deep text-xs font-bold flex items-center">
            Lihat Semua <ChevronRight size={14} />
          </button>
        </div>
        
        {goals.map(goal => (
           <div key={goal.id} className="glass-card p-5 border-pink-soft">
              <div className="flex items-center justify-between mb-3">
                 <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-pink-soft rounded-2xl flex items-center justify-center text-pink-deep">
                       {IconComponent(goal.icon, { size: 20 })}
                    </div>
                    <div>
                       <h4 className="text-sm font-bold text-slate-800">{goal.name}</h4>
                       <p className="text-[10px] text-slate-400">Target: {formatCurrency(goal.targetAmount)}</p>
                    </div>
                 </div>
                 <span className="text-xs font-bold text-pink-deep">
                    {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
                 </span>
              </div>
              <div className="w-full h-2 bg-pink-soft/50 rounded-full overflow-hidden">
                 <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(goal.currentAmount / goal.targetAmount) * 100}%` }}
                    className="h-full bg-pink-deep"
                 />
              </div>
           </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800">Transaksi Terakhir 📝</h3>
          <button className="text-pink-deep text-xs font-bold">Lihat Semua</button>
        </div>
        
        <div className="space-y-3">
          {transactions.slice(0, 4).map(transaction => {
            const category = categories.find(c => c.id === transaction.categoryId);
            return (
              <div key={transaction.id} className="flex items-center justify-between p-4 bg-white/50 rounded-3xl border border-white hover:bg-white transition-colors cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: category?.color + '40' }}
                  >
                    {category && IconComponent(category.icon, { size: 24, style: { color: category.color } })}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">{category?.name}</h4>
                    <p className="text-[10px] text-slate-400">{new Date(transaction.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })} • {transaction.note}</p>
                  </div>
                </div>
                <p className={cn(
                  "font-bold text-sm",
                  transaction.type === 'INCOME' ? "text-green-500" : "text-pink-deep"
                )}>
                  {transaction.type === 'INCOME' ? '+' : '-'} {formatCurrency(transaction.amount)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
