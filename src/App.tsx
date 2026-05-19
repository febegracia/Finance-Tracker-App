/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Page, Transaction, Goal, Category } from './types';
import SplashScreen from './pages/SplashScreen';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import TransactionForm from './pages/TransactionForm';
import Statistics from './pages/Statistics';
import Goals from './pages/Goals';
import CalendarPage from './pages/Calendar';
import Profile from './pages/Profile';
import Navigation from './components/Navigation';

// Mock Data
const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Makanan', icon: 'Utensils', color: '#FFB7C5' },
  { id: '2', name: 'Transport', icon: 'Car', color: '#B7E4FF' },
  { id: '3', name: 'Shopping', icon: 'ShoppingBag', color: '#D4B7FF' },
  { id: '4', name: 'Hiburan', icon: 'Music', color: '#FFF3B7' },
  { id: '5', name: 'Gaji', icon: 'Wallet', color: '#B7FFD4' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't1', amount: 50000, type: 'EXPENSE', categoryId: '1', note: 'Makan siang', date: new Date().toISOString() },
  { id: 't2', amount: 2000000, type: 'INCOME', categoryId: '5', note: 'Gaji Bulanan', date: new Date().toISOString() },
];

const INITIAL_GOALS: Goal[] = [
  { id: 'g1', name: 'Liburan ke Bali', targetAmount: 5000000, currentAmount: 1200000, deadline: '2026-12-31', icon: 'PalmTree' },
];

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('SPLASH');
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [goals, setGoals] = useState<Goal[]>(INITIAL_GOALS);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  useEffect(() => {
    if (currentPage === 'SPLASH') {
      const timer = setTimeout(() => {
        setCurrentPage('AUTH');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  const handleLogin = (name: string, email: string) => {
    setUser({ name, email });
    setCurrentPage('DASHBOARD');
  };

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newT = { ...t, id: Math.random().toString(36).substring(7) };
    setTransactions([newT, ...transactions]);
    setCurrentPage('DASHBOARD');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'SPLASH':
        return <SplashScreen key="splash" />;
      case 'AUTH':
        return <Auth key="auth" onLogin={handleLogin} />;
      case 'DASHBOARD':
        return <Dashboard key="dashboard" transactions={transactions} goals={goals} categories={INITIAL_CATEGORIES} user={user} onNavigate={setCurrentPage} />;
      case 'TRANSACTION':
        return <TransactionForm key="transaction" categories={INITIAL_CATEGORIES} onSubmit={addTransaction} onBack={() => setCurrentPage('DASHBOARD')} />;
      case 'STATS':
        return <Statistics key="stats" transactions={transactions} categories={INITIAL_CATEGORIES} />;
      case 'GOALS':
        return <Goals key="goals" goals={goals} setGoals={setGoals} />;
      case 'CALENDAR':
        return <CalendarPage key="calendar" transactions={transactions} />;
      case 'PROFILE':
        return <Profile key="profile" user={user} onLogout={() => { setUser(null); setCurrentPage('AUTH'); }} />;
      default:
        return <Dashboard transactions={transactions} goals={goals} categories={INITIAL_CATEGORIES} user={user} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto relative bg-cream overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
           key={currentPage}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           exit={{ opacity: 0, x: -20 }}
           transition={{ duration: 0.3 }}
           className="h-full pb-20"
        >
          {renderPage()}
        </motion.div>
      </AnimatePresence>
      
      {currentPage !== 'SPLASH' && currentPage !== 'AUTH' && (
        <Navigation activePage={currentPage} onNavigate={setCurrentPage} />
      )}
    </div>
  );
};

export default App;
