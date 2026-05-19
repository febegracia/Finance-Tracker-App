import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

interface AuthProps {
  onLogin: (name: string, email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(name || 'Bestie', email);
  };

  return (
    <div className="min-h-screen p-8 flex flex-col justify-center">
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-pink-deep mb-2">
          {isLogin ? 'Selamat Datang Kembali, Cantik! ✨' : 'Hai, Mari Berkenalan! 🌸'}
        </h2>
        <p className="text-slate-400">
          {isLogin ? 'Yuk, catat keuanganmu hari ini agar impianmu cepat terwujud.' : 'Mulai perjalanan finansialmu yang estetik bersama Bloom.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="relative group">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-primary group-focus-within:text-pink-deep" size={20} />
            <input
              type="text"
              placeholder="Nama Lengkap"
              className="w-full pl-12 pr-4 py-4 bg-white rounded-3xl border-2 border-transparent focus:border-pink-primary outline-none transition-all"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}
        
        <div className="relative group">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-primary group-focus-within:text-pink-deep" size={20} />
          <input
            type="email"
            placeholder="Alamat Email"
            className="w-full pl-12 pr-4 py-4 bg-white rounded-3xl border-2 border-transparent focus:border-pink-primary outline-none transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="relative group">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-primary group-focus-within:text-pink-deep" size={20} />
          <input
            type="password"
            placeholder="Kata Sandi"
            className="w-full pl-12 pr-4 py-4 bg-white rounded-3xl border-2 border-transparent focus:border-pink-primary outline-none transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {isLogin && (
          <div className="text-right">
            <button type="button" className="text-xs font-semibold text-pink-deep hover:underline">Lupa kata sandi?</button>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-4 bg-pink-deep text-white rounded-3xl font-bold shadow-lg shadow-pink-primary/40 flex items-center justify-center space-x-2 active:scale-95 transition-transform"
        >
          <span>{isLogin ? 'Masuk Sekarang' : 'Daftar Yuk'}</span>
          <ArrowRight size={20} />
        </button>
      </form>

      <div className="mt-12 text-center">
        <p className="text-sm text-slate-400">
          {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="ml-1 text-pink-deep font-bold hover:underline"
          >
            {isLogin ? 'Daftar Disini' : 'Masuk Saja'}
          </button>
        </p>
      </div>

      {/* Decorative blobs */}
      <div className="fixed -z-10 top-0 left-0 w-64 h-64 bg-pink-primary/10 rounded-full blur-3xl" />
      <div className="fixed -z-10 bottom-0 right-0 w-80 h-80 bg-pink-deep/5 rounded-full blur-3xl" />
    </div>
  );
};

export default Auth;
