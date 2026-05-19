import React from 'react';
import { motion } from 'motion/react';
import { Page } from '../types';
import { Home, PieChart, Target, Calendar, User, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

interface NavigationProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activePage, onNavigate }) => {
  const items = [
    { id: 'DASHBOARD' as Page, icon: Home, label: 'Beranda' },
    { id: 'STATS' as Page, icon: PieChart, label: 'Statistik' },
    { id: 'GOALS' as Page, icon: Target, label: 'Tabungan' },
    { id: 'CALENDAR' as Page, icon: Calendar, label: 'Jadwal' },
    { id: 'PROFILE' as Page, icon: User, label: 'Profil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto px-6 pb-6 pt-2 pointer-events-none z-50">
      <div className="glass-card flex items-center justify-between px-6 py-3 pointer-events-auto border-pink-primary/30 shadow-xl">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={cn(
              "flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300",
              activePage === item.id ? "text-pink-deep bg-pink-soft/50 scale-110" : "text-slate-400 hover:text-pink-primary"
            )}
          >
            <item.icon size={22} />
            <span className="text-[10px] mt-1 font-medium">{item.label}</span>
          </button>
        ))}
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => onNavigate('TRANSACTION')}
          className="absolute -top-12 left-1/2 -translate-x-1/2 w-14 h-14 bg-pink-deep text-white rounded-full shadow-lg shadow-pink-primary/50 flex items-center justify-center border-4 border-cream"
        >
          <Plus size={28} />
        </motion.button>
      </div>
    </div>
  );
};

export default Navigation;
