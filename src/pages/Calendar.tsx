import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { id } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { Transaction } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';

interface CalendarProps {
  transactions: Transaction[];
}

const CalendarPage: React.FC<CalendarProps> = ({ transactions }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <div className="p-6 pt-10">
      <h1 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
        Kalender Cuan 🗓️
      </h1>

      {/* Month Selector */}
      <div className="flex items-center justify-between mb-6 glass-card p-4 border-pink-soft/50">
        <button onClick={prevMonth} className="w-8 h-8 flex items-center justify-center text-pink-deep bg-pink-soft/30 rounded-xl">
          <ChevronLeft size={20} />
        </button>
        <h2 className="text-base font-bold text-slate-700 capitalize">
          {format(currentMonth, 'MMMM yyyy', { locale: id })}
        </h2>
        <button onClick={nextMonth} className="w-8 h-8 flex items-center justify-center text-pink-deep bg-pink-soft/30 rounded-xl">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2 mb-8">
        {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(day => (
          <div key={day} className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest py-2">
            {day}
          </div>
        ))}
        {days.map(day => {
          const dayTransactions = transactions.filter(t => isSameDay(new Date(t.date), day));
          const dailyExpense = dayTransactions.filter(t => t.type === 'EXPENSE').reduce((s,t) => s + t.amount, 0);
          const hasTransactions = dayTransactions.length > 0;
          const isToday = isSameDay(day, new Date());

          return (
            <motion.div
              whileTap={{ scale: 0.9 }}
              key={day.toISOString()}
              className={cn(
                "h-16 rounded-2xl flex flex-col items-center justify-center relative cursor-pointer transition-colors",
                isToday ? "bg-pink-deep text-white shadow-lg" : "bg-white/40 hover:bg-white",
                !isToday && hasTransactions && "border-b-2 border-pink-primary"
              )}
            >
              <span className={cn(
                "text-xs font-bold",
                isToday ? "text-white" : "text-slate-600"
              )}>{format(day, 'd')}</span>
              
              {hasTransactions && !isToday && (
                 <div className="mt-1 flex gap-0.5">
                   {dayTransactions.slice(0,3).map((t, i) => (
                      <div key={i} className={cn("w-1 h-1 rounded-full", t.type === 'INCOME' ? 'bg-green-400' : 'bg-pink-primary')} />
                   ))}
                 </div>
              )}
              
              {dailyExpense > 0 && (
                <span className={cn(
                  "text-[8px] absolute bottom-1 truncate max-w-full px-1",
                  isToday ? "text-white/80 font-medium" : "text-pink-deep/60 font-bold"
                )}>
                  {dailyExpense > 99999 ? '99k+' : formatCurrency(dailyExpense).replace('Rp', '').trim()}
                </span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Daily Detail Section */}
      <div className="space-y-4">
         <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-800">Detail Hari Ini ✨</h3>
            <span className="text-xs text-slate-400 font-medium">{format(new Date(), 'EEEE, d MMM', { locale: id })}</span>
         </div>
         
         {transactions.filter(t => isSameDay(new Date(t.date), new Date())).length > 0 ? (
            transactions.filter(t => isSameDay(new Date(t.date), new Date())).map(t => (
               <div key={t.id} className="p-4 bg-white/60 rounded-[28px] border border-white flex items-center justify-between">
                  <div>
                     <p className="text-xs font-bold text-slate-700">{t.note}</p>
                     <p className="text-[10px] text-slate-400 uppercase tracking-wide">Category ID: {t.categoryId}</p>
                  </div>
                  <p className={cn("font-bold text-sm", t.type === 'INCOME' ? 'text-green-500' : 'text-pink-deep')}>
                     {t.type === 'INCOME' ? '+' : '-'} {formatCurrency(t.amount)}
                  </p>
               </div>
            ))
         ) : (
            <div className="text-center py-8 glass-card border-dashed">
               <p className="text-sm text-slate-400 italic">Belum ada transaksi hari ini buncay! 💸</p>
            </div>
         )}
      </div>
    </div>
  );
};

export default CalendarPage;
