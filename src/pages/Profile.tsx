import React from 'react';
import { motion } from 'motion/react';
import { Settings, LogOut, Shield, Heart, HelpCircle, ChevronRight, User as UserIcon, Camera } from 'lucide-react';
import { cn } from '../lib/utils';

interface ProfileProps {
  user: { name: string; email: string } | null;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const menuItems = [
    { icon: UserIcon, label: 'Edit Profil', color: 'text-blue-400', bg: 'bg-blue-50' },
    { icon: Shield, label: 'Keamanan Akun', color: 'text-green-400', bg: 'bg-green-50' },
    { icon: Heart, label: 'Wishlist Saya', color: 'text-pink-deep', bg: 'bg-pink-50' },
    { icon: Settings, label: 'Pengaturan App', color: 'text-slate-400', bg: 'bg-slate-50' },
    { icon: HelpCircle, label: 'Pusat Bantuan', color: 'text-amber-400', bg: 'bg-amber-50' },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Upper Section */}
      <div className="bg-pink-primary pt-16 pb-20 px-8 rounded-b-[60px] relative overflow-hidden">
         <div className="relative z-10 flex flex-col items-center">
            <div className="relative mb-4">
               <div className="w-28 h-28 rounded-[40px] bg-white p-1 shadow-2xl">
                  <img 
                    src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.name || 'Aesthetic'}`} 
                    alt="Avatar" 
                    className="w-full h-full rounded-[36px] bg-pink-soft"
                  />
               </div>
               <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white text-pink-deep rounded-2xl shadow-lg flex items-center justify-center border-4 border-pink-primary">
                  <Camera size={18} />
               </button>
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">{user?.name || 'Bloom User'}</h2>
            <p className="text-white/80 text-sm font-medium">{user?.email || 'bestie@bloom.finance'}</p>
         </div>
         
         {/* Decorative blobbies */}
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
         <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-soft/30 rounded-full blur-xl translate-y-1/2 -translate-x-1/2" />
      </div>

      {/* Level Card */}
      <div className="px-8 -mt-12 mb-8 relative z-20">
         <div className="glass-card p-6 flex items-center justify-between border-white shadow-xl">
            <div className="flex items-center space-x-4">
               <div className="w-12 h-12 bg-pink-soft rounded-2xl flex items-center justify-center text-pink-deep">
                  <Heart size={24} fill="currentColor" />
               </div>
               <div>
                  <p className="text-[10px] font-bold text-pink-deep uppercase tracking-widest">Loyalty Level</p>
                  <h4 className="text-base font-bold text-slate-800 tracking-tight">Financial Queen 👑</h4>
               </div>
            </div>
            <div className="text-right">
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">XP Points</p>
               <p className="text-base font-bold text-pink-deep">4.2k</p>
            </div>
         </div>
      </div>

      {/* Menu List */}
      <div className="px-8 space-y-3 mb-10">
         {menuItems.map((item, i) => (
            <motion.button
               whileHover={{ x: 5 }}
               key={i}
               className="w-full p-4 bg-white/60 hover:bg-white rounded-[28px] border border-white flex items-center justify-between transition-all"
            >
               <div className="flex items-center space-x-4">
                  <div className={cn("w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm", item.bg, item.color)}>
                     <item.icon size={20} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{item.label}</span>
               </div>
               <ChevronRight size={18} className="text-slate-300" />
            </motion.button>
         ))}
      </div>

      {/* Logout */}
      <div className="px-8 pb-10">
         <button 
           onClick={onLogout}
           className="w-full py-4 border-2 border-pink-soft rounded-[32px] text-pink-deep font-bold flex items-center justify-center gap-2 hover:bg-pink-soft/20 transition-colors"
         >
            <LogOut size={20} /> Keluar Akun
         </button>
         <p className="text-center mt-6 text-[10px] font-bold text-slate-300 uppercase tracking-[4px]">Bloom v1.0.0</p>
      </div>
    </div>
  );
};

export default Profile;
