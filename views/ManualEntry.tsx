
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Transaction, TransactionType, Category } from '../types';

interface ManualEntryProps {
  onAdd: (t: Omit<Transaction, 'id'>) => void;
  categories: Category[];
}

const ManualEntry: React.FC<ManualEntryProps> = ({ onAdd, categories }) => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('0');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const filteredCategories = categories.filter(c => c.type === type);

  const handleKeyPress = (val: string) => {
    if (val === 'backspace') {
      setAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
    } else if (val === ',') {
      if (!amount.includes(',')) {
        setAmount(prev => prev + ',');
      }
    } else {
      setAmount(prev => prev === '0' ? val : prev + val);
    }
  };

  const handleSave = () => {
    if (!selectedCategoryId) {
      alert('Por favor, selecione uma categoria.');
      return;
    }
    
    onAdd({
      description: description || 'Nova Transação',
      amount: parseFloat(amount.replace(',', '.')),
      date: new Date().toISOString().split('T')[0],
      categoryId: selectedCategoryId,
      type: type
    });
    navigate('/dashboard');
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex justify-center">
      <div className="w-full max-w-md flex flex-col relative overflow-hidden pb-8">
        <header className="px-6 pt-12 pb-4 flex items-center justify-between">
          <button onClick={() => navigate('/dashboard')} className="p-2 rounded-full bg-primary/10 dark:bg-primary/5 text-primary">
            <span className="material-icons-round">arrow_back_ios_new</span>
          </button>
          <h1 className="text-lg font-bold">Adicionar Transação</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 px-6 flex flex-col">
          <div className="mt-4 mb-4 text-center">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-1 block">VALOR</span>
            <div className="flex items-center justify-center">
              <span className="text-3xl font-extrabold text-primary mr-1">R$</span>
              <span className="text-5xl font-extrabold tracking-tight">{amount}</span>
            </div>
          </div>

          <div className="bg-primary/5 dark:bg-surface/50 p-1 rounded-2xl flex mb-6">
            <button 
              onClick={() => {
                setType(TransactionType.EXPENSE);
                setSelectedCategoryId(null);
              }}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${type === TransactionType.EXPENSE ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'text-slate-500'}`}
            >
              Despesa
            </button>
            <button 
              onClick={() => {
                setType(TransactionType.INCOME);
                setSelectedCategoryId(null);
              }}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${type === TransactionType.INCOME ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'text-slate-500'}`}
            >
              Receita
            </button>
          </div>

          <div className="space-y-4 mb-6">
            {/* Note Input */}
            <div className="bg-white dark:bg-surface/30 p-4 rounded-2xl border border-slate-200 dark:border-card-border shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <span className="material-icons-round text-lg">description</span>
                </div>
                <input 
                  className="bg-transparent border-none focus:ring-0 w-full font-medium placeholder:text-slate-400 text-sm" 
                  placeholder="Adicionar nota..." 
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>

            {/* Category Selection Area - List/Grid format */}
            <div className="space-y-3">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest ml-1">Categoria</label>
              <div className="grid grid-cols-3 gap-2">
                {filteredCategories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={`flex items-center justify-center gap-2 py-3 px-2 rounded-2xl border transition-all ${
                      selectedCategoryId === cat.id 
                        ? 'bg-primary/20 border-primary text-primary shadow-[0_0_10px_rgba(28,227,108,0.2)]' 
                        : 'bg-white dark:bg-surface/30 border-slate-200 dark:border-card-border text-slate-500'
                    }`}
                  >
                    <span className="material-icons-round text-lg shrink-0" style={{ color: selectedCategoryId === cat.id ? undefined : cat.color }}>
                      {cat.icon}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase truncate tracking-tight">
                      {cat.name}
                    </span>
                  </button>
                ))}
                <button 
                  onClick={() => navigate('/add-category')}
                  className="flex items-center justify-center gap-2 py-3 px-2 rounded-2xl border border-dashed border-primary/40 bg-primary/5 text-primary/60 hover:bg-primary/10 transition-colors"
                >
                  <span className="material-icons-round text-lg">add</span>
                  <span className="text-[10px] font-extrabold uppercase tracking-tight">Nova</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        <section className="px-4 pb-4">
          <div className="grid grid-cols-3 gap-2 mb-6">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0'].map(key => (
              <button 
                key={key} 
                onClick={() => handleKeyPress(key)}
                className="py-4 text-xl font-bold bg-white dark:bg-surface/40 border border-slate-100 dark:border-white/5 rounded-2xl active:bg-primary/20 transition-colors dark:text-white"
              >
                {key}
              </button>
            ))}
            <button 
              onClick={() => handleKeyPress('backspace')}
              className="py-4 text-xl font-bold bg-white dark:bg-surface/40 border border-slate-100 dark:border-white/5 rounded-2xl active:bg-primary/20 transition-colors flex items-center justify-center dark:text-white"
            >
              <span className="material-icons-round">backspace</span>
            </button>
          </div>
          
          <button 
            onClick={handleSave}
            className="w-full py-5 bg-primary text-background-dark font-extrabold text-lg rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <span>Salvar Transação</span>
            <span className="material-icons-round">check_circle</span>
          </button>
        </section>
        
        <div className="h-1 w-32 bg-slate-300 dark:bg-neutral-800 rounded-full mx-auto opacity-30"></div>
      </div>
    </div>
  );
};

export default ManualEntry;
