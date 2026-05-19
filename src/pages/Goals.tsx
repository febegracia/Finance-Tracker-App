import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Plus, ChevronRight, Gift, Coins, Trophy } from 'lucide-react';
import { Goal } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import * as LucideIcons from 'lucide-react';

interface GoalsProps {
  goals: Goal[];
  setGoals: React.Dispatch<React.SetStateAction<Goal[]>>;
}

const Goals: React.FC<GoalsProps> = ({ goals, setGoals }) => {
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newTarget, setNewTarget] = useState('');

  const handleAdd = () => {
    if (!newName || !newTarget) return;
    const newGoal: Goal = {
      id: Math.random().toString(36).substring(7),
      name: newName,
      targetAmount: parseFloat(newTarget),
      currentAmount: 0,
      deadline: '2026-12-31',
      icon: 'Gift'
    };
    setGoals([...goals, newGoal]);
    setNewName('');
    setNewTarget('');
    setShowAdd(false);
  };

  const IconComponent = (name: string, props: any) => {
    const Icon = (LucideIcons as any)[name];
    return Icon ? <Icon {...props} /> : null;
  };

  return (
    <div className="p-6 pt-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Target Menabung 🌸</h1>
        <button 
           onClick={() => setShowAdd(true)}
           className="w-10 h-10 bg-pink-deep text-white rounded-2xl flex items-center justify-center shadow-lg shadow-pink-primary/40 active:scale-90 transition-transform"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Summary Widget */}
      <div className="bg-gradient-to-br from-pink-soft to-cream p-6 rounded-[32px] border border-white mb-8 flex items-center justify-between">
         <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-pink-deep shadow-sm">
               <Coins size={24} />
            </div>
            <div>
               <p className="text-[10px] font-bold text-pink-deep uppercase tracking-widest">Total Tabungan</p>
               <h3 className="text-xl font-bold text-slate-800">
                  {formatCurrency(goals.reduce((s, g) => s + g.currentAmount, 0))}
               </h3>
            </div>
         </div>
         <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Target Tercapai</p>
            <h3 className="text-xl font-bold text-pink-deep">12%</h3>
         </div>
      </div>

      <div className="space-y-6">
        {goals.map(goal => (
          <div key={goal.id} className="glass-card p-6 border-pink-soft/30 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 bg-pink-soft/50 rounded-[20px] flex items-center justify-center text-pink-deep">
                  {IconComponent(goal.icon, { size: 30 })}
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg leading-none mb-1">{goal.name}</h3>
                  <p className="text-xs text-slate-400 font-medium tracking-wide">Sampai {new Date(goal.deadline).toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="bg-pink-deep text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-tighter">
                {Math.round((goal.currentAmount / goal.targetAmount) * 100)}%
              </div>
            </div>

            <div className="flex justify-between items-end mb-2">
               <div className="flex items-baseline space-x-1">
                  <span className="text-base font-bold text-slate-700">{formatCurrency(goal.currentAmount)}</span>
                  <span className="text-xs text-slate-400 font-medium italic">dari {formatCurrency(goal.targetAmount)}</span>
               </div>
               <span className="text-[10px] font-bold text-slate-400 uppercase">Sisa {formatCurrency(goal.targetAmount - goal.currentAmount)}</span>
            </div>

            <div className="w-full h-3 bg-pink-soft/30 rounded-full overflow-hidden">
               <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(goal.currentAmount / goal.targetAmount) * 100}%` }}
                  className="h-full bg-pink-deep relative"
               >
                  <div className="absolute top-0 right-0 h-full w-full opacity-20 bg-gradient-to-r from-transparent to-white animate-pulse" />
               </motion.div>
            </div>
            
            <button className="w-full mt-5 py-3 border-2 border-pink-soft rounded-2xl text-pink-deep text-xs font-bold hover:bg-pink-soft/10 transition-colors flex items-center justify-center gap-2">
               Yuk, Tambah Tabungan <Plus size={14} />
            </button>
          </div>
        ))}
      </div>

      <AnimatePresence>
         {showAdd && (
            <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-900/40 backdrop-blur-sm p-4">
               <motion.div
                  initial={{ y: 100 }}
                  animate={{ y: 0 }}
                  exit={{ y: 100 }}
                  className="w-full max-w-md bg-white rounded-[40px] p-8 shadow-2xl"
               >
                  <h3 className="text-xl font-bold text-slate-800 mb-6">Tambah Target Baru 💖</h3>
                  <div className="space-y-4 mb-8">
                     <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase px-2">Nama Keinginan</label>
                        <input
                           type="text"
                           placeholder="Contoh: Beli Tas Baru"
                           className="w-full bg-cream/50 rounded-2xl p-4 outline-none border-2 border-transparent focus:border-pink-primary"
                           value={newName}
                           onChange={e => setNewName(e.target.value)}
                        />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase px-2">Target Nominal</label>
                        <input
                           type="number"
                           placeholder="0"
                           className="w-full bg-cream/50 rounded-2xl p-4 outline-none border-2 border-transparent focus:border-pink-primary"
                           value={newTarget}
                           onChange={e => setNewTarget(e.target.value)}
                        />
                     </div>
                  </div>
                  <div className="flex gap-3">
                     <button onClick={() => setShowAdd(false)} className="flex-1 py-4 text-slate-400 font-bold text-sm">Batal</button>
                     <button onClick={handleAdd} className="flex-[2] py-4 bg-pink-deep text-white rounded-3xl font-bold shadow-lg shadow-pink-primary/40 active:scale-95 transition-transform">Buat Sekarang</button>
                  </div>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </div>
  );
};

export default Goals;
