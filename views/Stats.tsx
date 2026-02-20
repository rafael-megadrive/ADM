
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Transaction, Category, TransactionType } from '../types';

interface StatsProps {
  transactions: Transaction[];
  categories: Category[];
}

const Stats: React.FC<StatsProps> = ({ transactions, categories }) => {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('monthly');

  const totalIncome = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((acc, t) => acc + t.amount, 0);

  // Group by Category
  const categoryStats = categories.map(cat => {
    const total = transactions
      .filter(t => t.categoryId === cat.id)
      .reduce((acc, t) => acc + t.amount, 0);
    return { ...cat, total };
  }).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

  const maxCategorySpend = Math.max(...categoryStats.map(c => c.total), 1);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="h-12 w-full"></div>
      <header className="px-5 pb-4 max-w-md mx-auto">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => navigate('/dashboard')} className="flex items-center text-primary">
            <span className="material-icons-round text-2xl">chevron_left</span>
          </button>
          <h1 className="text-3xl font-extrabold tracking-tight">Estatísticas</h1>
          <div className="w-10"></div>
        </div>

        <div className="bg-slate-200 dark:bg-surface p-1 rounded-2xl flex items-center mb-8">
          <button 
            onClick={() => setPeriod('weekly')}
            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${period === 'weekly' ? 'bg-primary text-background-dark shadow-sm' : 'text-slate-500'}`}
          >
            Semanal
          </button>
          <button 
            onClick={() => setPeriod('monthly')}
            className={`flex-1 py-2 text-sm font-bold rounded-xl transition-all ${period === 'monthly' ? 'bg-primary text-background-dark shadow-sm' : 'text-slate-500'}`}
          >
            Mensal
          </button>
        </div>

        <section className="space-y-4 mb-8">
          <div className="bg-white dark:bg-surface border border-slate-100 dark:border-card-border p-6 rounded-3xl shadow-sm">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Gasto Médio Diário</p>
                <h2 className="text-3xl font-extrabold text-expense">R$ {(totalExpense / 30).toFixed(2)}</h2>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg">+4.2%</span>
              </div>
            </div>
            
            {/* Minimalist Line Chart SVG */}
            <div className="h-24 w-full mt-6 flex items-end justify-between gap-1">
              {[40, 65, 45, 80, 55, 90, 70, 60, 85, 40, 50, 75].map((h, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-t-sm transition-all duration-700 ${i === 11 ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'}`}
                  style={{ height: `${h}%` }}
                ></div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
              <span>01 Out</span>
              <span>15 Out</span>
              <span>30 Out</span>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-lg font-bold mb-4">Gasto por Categoria</h3>
          <div className="space-y-5">
            {categoryStats.map(cat => (
              <div key={cat.id} className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <span className="material-icons-round text-lg" style={{ color: cat.color }}>{cat.icon}</span>
                    <span className="font-bold">{cat.name}</span>
                  </div>
                  <span className="font-extrabold">R$ {cat.total.toFixed(2)}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out" 
                    style={{ 
                      width: `${(cat.total / maxCategorySpend) * 100}%`,
                      backgroundColor: cat.color 
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-2 gap-4 pb-32">
          <div className="bg-primary/5 border border-primary/20 p-4 rounded-3xl">
            <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Total Receitas</p>
            <h4 className="text-xl font-extrabold text-primary">R$ {totalIncome.toFixed(0)}</h4>
          </div>
          <div className="bg-expense/5 border border-expense/20 p-4 rounded-3xl">
            <p className="text-[10px] font-bold text-expense uppercase tracking-widest mb-1">Total Despesas</p>
            <h4 className="text-xl font-extrabold text-expense">R$ {totalExpense.toFixed(0)}</h4>
          </div>
        </section>
      </header>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[94%] max-w-md bg-white/80 dark:bg-surface/90 backdrop-blur-xl rounded-full border border-slate-200 dark:border-card-border shadow-2xl px-4 py-3 z-50">
        <div className="flex justify-between items-center">
          <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">dashboard</span>
          </button>
          <button onClick={() => navigate('/history')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">receipt_long</span>
          </button>
          <button onClick={() => navigate('/manual-entry')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">edit_note</span>
          </button>
          <button onClick={() => navigate('/scanner')} className="w-14 h-14 -mt-10 bg-primary text-background-dark rounded-full shadow-lg shadow-primary/30 flex items-center justify-center active:scale-95 transition-transform">
            <span className="material-icons-round text-3xl">add_a_photo</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-icons-round">bar_chart</span>
            <span className="w-1 h-1 bg-primary rounded-full"></span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">person</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Stats;
