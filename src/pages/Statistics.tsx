import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Transaction, Category } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import * as LucideIcons from 'lucide-react';

interface StatisticsProps {
  transactions: Transaction[];
  categories: Category[];
}

const Statistics: React.FC<StatisticsProps> = ({ transactions, categories }) => {
  const expenseData = useMemo(() => {
    const data: Record<string, { value: number; name: string; color: string; icon: string }> = {};
    
    transactions.filter(t => t.type === 'EXPENSE').forEach(t => {
      const cat = categories.find(c => c.id === t.categoryId);
      if (!cat) return;
      
      if (!data[cat.id]) {
        data[cat.id] = { value: 0, name: cat.name, color: cat.color, icon: cat.icon };
      }
      data[cat.id].value += t.amount;
    });
    
    return Object.values(data);
  }, [transactions, categories]);

  const weeklyData = [
    { day: 'Sen', amount: 45000 },
    { day: 'Sel', amount: 120000 },
    { day: 'Rab', amount: 80000 },
    { day: 'Kam', amount: 200000 },
    { day: 'Jum', amount: 150000 },
    { day: 'Sab', amount: 300000 },
    { day: 'Min', amount: 100000 },
  ];

  const IconComponent = (name: string, props: any) => {
    const Icon = (LucideIcons as any)[name];
    return Icon ? <Icon {...props} /> : null;
  };

  return (
    <div className="p-6 pt-10">
      <h1 className="text-2xl font-bold text-slate-800 mb-8">Statistik Keuangan 📊</h1>

      {/* Expense Allocation */}
      <div className="glass-card p-6 mb-8">
        <h3 className="font-bold text-slate-600 text-sm mb-6 uppercase tracking-wider">Alokasi Pengeluaran</h3>
        <div className="h-64 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={expenseData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={8}
                dataKey="value"
              >
                {expenseData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Total</p>
             <p className="text-lg font-bold text-pink-deep">
                {formatCurrency(expenseData.reduce((s, i) => s + i.value, 0))}
             </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
           {expenseData.map(item => (
              <div key={item.name} className="flex items-center space-x-2">
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                 <div>
                    <p className="text-[10px] font-bold text-slate-800 leading-none">{item.name}</p>
                    <p className="text-[10px] text-slate-400">{formatCurrency(item.value)}</p>
                 </div>
              </div>
           ))}
        </div>
      </div>

      {/* Weekly Spending */}
      <div className="glass-card p-6 mb-8 overflow-hidden">
         <h3 className="font-bold text-slate-600 text-sm mb-6 uppercase tracking-wider">Pengeluaran Mingguan</h3>
         <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={weeklyData}>
                  <XAxis 
                    dataKey="day" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#CBD5E1' }}
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="amount" radius={[10, 10, 10, 10]}>
                     {weeklyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 5 ? '#FF91A4' : '#FFB7C5'} />
                     ))}
                  </Bar>
               </BarChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Category List */}
      <div className="space-y-4">
         <h3 className="font-bold text-slate-800">Detail per Kategori 🎀</h3>
         {expenseData.sort((a,b) => b.value - a.value).map(item => (
            <motion.div 
               whileHover={{ x: 5 }}
               key={item.name} 
               className="flex items-center justify-between p-4 bg-white/60 rounded-3xl"
            >
               <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center" style={{ backgroundColor: item.color + '30' }}>
                     {IconComponent(item.icon, { size: 20, style: { color: item.color } })}
                  </div>
                  <span className="text-sm font-bold text-slate-700">{item.name}</span>
               </div>
               <p className="text-sm font-bold text-pink-deep">{formatCurrency(item.value)}</p>
            </motion.div>
         ))}
      </div>
    </div>
  );
};

export default Statistics;
