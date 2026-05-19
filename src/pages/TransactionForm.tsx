import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Check, Camera, Image as ImageIcon } from 'lucide-react';
import { Category, TransactionType } from '../types';
import * as LucideIcons from 'lucide-react';
import { cn } from '../lib/utils';

interface TransactionFormProps {
  categories: Category[];
  onSubmit: (t: any) => void;
  onBack: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ categories, onSubmit, onBack }) => {
  const [type, setType] = useState<TransactionType>('EXPENSE');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !categoryId) return;
    
    onSubmit({
      amount: parseFloat(amount),
      type,
      categoryId,
      note: note || 'Tanpa catatan',
      date: new Date(date).toISOString(),
    });
  };

  const IconComponent = (name: string, props: any) => {
    const Icon = (LucideIcons as any)[name];
    return Icon ? <Icon {...props} /> : null;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-pink-primary pt-12 pb-6 px-6 flex items-center justify-between text-white sticky top-0 z-10">
        <button onClick={onBack} className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Catat Transaksi</h2>
        <div className="w-10 h-10" />
      </div>

      <div className="p-6">
        {/* Type Toggle */}
        <div className="flex bg-pink-soft/30 p-1 rounded-3xl mb-8">
          <button
            onClick={() => setType('EXPENSE')}
            className={cn(
              "flex-1 py-3 rounded-2xl text-sm font-bold transition-all",
              type === 'EXPENSE' ? "bg-white text-pink-deep shadow-sm" : "text-pink-deep/50"
            )}
          >
            Pengeluaran
          </button>
          <button
            onClick={() => setType('INCOME')}
            className={cn(
              "flex-1 py-3 rounded-2xl text-sm font-bold transition-all",
              type === 'INCOME' ? "bg-white text-green-600 shadow-sm" : "text-green-600/50"
            )}
          >
            Pemasukan
          </button>
        </div>

        {/* Amount Input */}
        <div className="mb-8">
           <label className="text-xs font-bold text-slate-400 block mb-2 px-2 uppercase tracking-widest">Nominal Uang</label>
           <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400">Rp</span>
              <input
                 type="number"
                 placeholder="0"
                 className="w-full bg-cream/30 border-2 border-transparent focus:border-pink-primary transition-all rounded-[32px] py-6 pl-16 pr-6 text-3xl font-bold text-slate-800 outline-none"
                 value={amount}
                 onChange={(e) => setAmount(e.target.value)}
              />
           </div>
        </div>

        {/* Categories Grid */}
        <div className="mb-8">
           <label className="text-xs font-bold text-slate-400 block mb-4 px-2 uppercase tracking-widest">Pilih Kategori</label>
           <div className="grid grid-cols-4 gap-3">
              {categories.map(category => (
                 <button
                    key={category.id}
                    onClick={() => setCategoryId(category.id)}
                    className={cn(
                       "flex flex-col items-center justify-center p-3 rounded-2xl transition-all",
                       categoryId === category.id 
                         ? "bg-pink-deep text-white shadow-lg scale-110" 
                         : "bg-pink-soft/20 text-pink-deep/70 hover:bg-pink-soft/40"
                    )}
                 >
                    <div className="mb-1">
                       {IconComponent(category.icon, { size: 24 })}
                    </div>
                    <span className="text-[10px] font-bold">{category.name}</span>
                 </button>
              ))}
           </div>
        </div>

        {/* Date & Note */}
        <div className="space-y-4 mb-10">
           <div className="glass-card p-4 flex items-center space-x-4 border-slate-100">
              <div className="text-pink-deep"><LucideIcons.Calendar size={20} /></div>
              <input
                 type="date"
                 className="flex-1 bg-transparent outline-none text-sm font-medium text-slate-600"
                 value={date}
                 onChange={(e) => setDate(e.target.value)}
              />
           </div>
           <div className="glass-card p-4 flex items-center space-x-4 border-slate-100">
              <div className="text-pink-deep"><LucideIcons.FileText size={20} /></div>
              <input
                 type="text"
                 placeholder="Tambah catatan kecil..."
                 className="flex-1 bg-transparent outline-none text-sm font-medium text-slate-600"
                 value={note}
                 onChange={(e) => setNote(e.target.value)}
              />
           </div>
           
           {/* Attachment mock */}
           <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-dashed border-pink-soft rounded-2xl text-pink-deep/50 text-xs font-bold">
                 <Camera size={16} /> Foto Struk
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-dashed border-pink-soft rounded-2xl text-pink-deep/50 text-xs font-bold">
                 <ImageIcon size={16} /> Galeri
              </button>
           </div>
        </div>

        {/* Action Button */}
        <button
           onClick={handleSubmit}
           disabled={!amount || !categoryId}
           className="w-full py-5 bg-pink-deep text-white rounded-[32px] font-bold text-lg shadow-xl shadow-pink-primary/40 flex items-center justify-center space-x-2 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale"
        >
           <Check size={24} />
           <span>Simpan Transaksi</span>
        </button>
      </div>
    </div>
  );
};

export default TransactionForm;
