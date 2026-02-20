
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Transaction, Category, TransactionType } from '../types';

interface HistoryProps {
  transactions: Transaction[];
  categories: Category[];
}

const History: React.FC<HistoryProps> = ({ transactions, categories }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'expenses' | 'income'>('all');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = transactions.filter(t => {
    const matchesType = filter === 'all' || 
                       (filter === 'expenses' && t.type === TransactionType.EXPENSE) || 
                       (filter === 'income' && t.type === TransactionType.INCOME);
    const matchesDate = !selectedDate || t.date === selectedDate;
    const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesDate && matchesSearch;
  });

  const getCategory = (id: string) => categories.find(c => c.id === id) || categories[0];

  // Helper to format YYYY-MM-DD to DD/MM without timezone shift
  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return 'Data';
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}`;
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="h-12 w-full"></div>
      <header className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-5 pb-4 max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate('/dashboard')} className="flex items-center text-primary">
            <span className="material-icons-round text-2xl">chevron_left</span>
          </button>
          <h1 className="text-2xl font-extrabold tracking-tight">Atividades</h1>
          <button onClick={() => navigate('/scanner')} className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary">
            <span className="material-icons-round text-2xl">document_scanner</span>
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="relative group">
            <span className="material-icons-round absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              className="w-full bg-slate-200 dark:bg-surface border-none rounded-2xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary/50 text-sm placeholder-slate-500" 
              placeholder="Buscar transações..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 items-center overflow-x-auto hide-scrollbar -mx-5 px-5">
            <button 
              onClick={() => setFilter('all')}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${filter === 'all' ? 'bg-primary text-background-dark' : 'bg-slate-200 dark:bg-surface text-slate-600 dark:text-slate-300'}`}
            >
              Tudo
            </button>
            <button 
              onClick={() => setFilter('expenses')}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${filter === 'expenses' ? 'bg-primary text-background-dark' : 'bg-slate-200 dark:bg-surface text-slate-600 dark:text-slate-300'}`}
            >
              Despesas
            </button>
            <button 
              onClick={() => setFilter('income')}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${filter === 'income' ? 'bg-primary text-background-dark' : 'bg-slate-200 dark:bg-surface text-slate-600 dark:text-slate-300'}`}
            >
              Receitas
            </button>
            
            {/* Date Search/Picker Fixed */}
            <div className="relative min-w-fit">
              <input 
                type="date" 
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
              <button 
                className={`whitespace-nowrap px-3 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1 ${selectedDate ? 'bg-primary text-background-dark' : 'bg-slate-200 dark:bg-surface text-slate-600 dark:text-slate-300'}`}
              >
                <span className="material-icons-round text-sm">calendar_month</span>
                {formatDisplayDate(selectedDate)}
              </button>
            </div>
            {selectedDate && (
              <button 
                onClick={() => setSelectedDate('')}
                className="shrink-0 p-1.5 bg-expense/10 text-expense rounded-full transition-colors active:scale-90"
              >
                <span className="material-icons-round text-xs">close</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="px-5 pt-2 pb-24 space-y-4 max-w-md mx-auto">
        {filteredTransactions.map(t => {
          const cat = getCategory(t.categoryId);
          // Split to avoid timezone shifts
          const [year, month, day] = t.date.split('-');
          const formattedDate = `${day}/${month}/${year}`;
          
          return (
            <div key={t.id} className="flex items-center gap-4 p-4 rounded-3xl bg-white dark:bg-surface border border-slate-100 dark:border-card-border shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center text-primary">
                <span className="material-icons-round">{cat.icon}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-sm truncate">{t.description}</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  {t.isOcrVerified && <span className="material-icons-round text-[12px] text-primary">verified</span>}
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium tracking-tight">
                    {formattedDate}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className={`font-extrabold text-sm ${t.type === TransactionType.INCOME ? 'text-primary' : 'text-expense'}`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'}R${t.amount.toFixed(2)}
                </span>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight mt-0.5">{cat.name}</p>
              </div>
            </div>
          );
        })}
        {filteredTransactions.length === 0 && (
          <div className="text-center py-24 opacity-40">
            <div className="w-20 h-20 bg-slate-100 dark:bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="material-icons-round text-4xl">search_off</span>
            </div>
            <p className="text-sm font-bold">Nenhuma transação encontrada</p>
            <p className="text-xs mt-1">Tente ajustar seus filtros ou busca.</p>
          </div>
        )}
      </main>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[94%] max-w-md bg-white/80 dark:bg-surface/90 backdrop-blur-xl rounded-full border border-slate-200 dark:border-card-border shadow-2xl px-4 py-3 z-50">
        <div className="flex justify-between items-center">
          <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">dashboard</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-icons-round">receipt_long</span>
            <span className="w-1 h-1 bg-primary rounded-full"></span>
          </button>
          <button onClick={() => navigate('/manual-entry')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">edit_note</span>
          </button>
          <button onClick={() => navigate('/scanner')} className="w-14 h-14 -mt-10 bg-primary text-background-dark rounded-full shadow-lg shadow-primary/30 flex items-center justify-center">
            <span className="material-icons-round text-3xl">add_a_photo</span>
          </button>
          <button onClick={() => navigate('/stats')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">bar_chart</span>
          </button>
          <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-slate-400">
            <span className="material-icons-round">person</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default History;
