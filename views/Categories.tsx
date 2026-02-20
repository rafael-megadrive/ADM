
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Category, TransactionType } from '../types';

interface CategoriesProps {
  categories: Category[];
}

const Categories: React.FC<CategoriesProps> = ({ categories }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TransactionType>(TransactionType.EXPENSE);

  const filteredCategories = categories.filter(cat => cat.type === activeTab);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen">
      <div className="max-w-[430px] mx-auto min-h-screen flex flex-col relative bg-white dark:bg-background-dark overflow-hidden">
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-12 pb-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
          <button onClick={() => navigate('/profile')} className="w-10 h-10 flex items-center justify-start text-primary">
            <span className="material-icons">arrow_back_ios</span>
          </button>
          <h1 className="text-lg font-bold">Gerenciar Categorias</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 overflow-y-auto px-4 py-6 hide-scrollbar">
          <div className="bg-slate-100 dark:bg-slate-800/50 p-1 rounded-2xl flex items-center mb-8">
            <button 
              onClick={() => setActiveTab(TransactionType.EXPENSE)}
              className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${activeTab === TransactionType.EXPENSE ? 'bg-white dark:bg-primary text-primary dark:text-white shadow-sm' : 'text-slate-500'}`}
            >
              Despesas
            </button>
            <button 
              onClick={() => setActiveTab(TransactionType.INCOME)}
              className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all ${activeTab === TransactionType.INCOME ? 'bg-white dark:bg-primary text-primary dark:text-white shadow-sm' : 'text-slate-500'}`}
            >
              Receitas
            </button>
          </div>

          <div className="mb-8 p-4 bg-primary/5 border border-primary/20 rounded-2xl flex items-start gap-3">
            <span className="material-icons text-primary text-xl">auto_fix_high</span>
            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider">Inteligência Artificial</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">O OCR utiliza estas categorias para organizar seus comprovantes bancários automaticamente.</p>
            </div>
          </div>

          <div className="space-y-3 mb-24">
            {filteredCategories.map(cat => (
              <div key={cat.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/30 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors group">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-white" 
                    style={{ backgroundColor: cat.color }}
                  >
                    <span className="material-icons">{cat.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{cat.name}</h4>
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Ativo para {cat.type === TransactionType.EXPENSE ? 'Despesa' : 'Receita'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-primary">
                    <span className="material-icons text-xl">edit</span>
                  </button>
                  <button className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-red-500">
                    <span className="material-icons text-xl">delete_outline</span>
                  </button>
                </div>
              </div>
            ))}
            {filteredCategories.length === 0 && (
              <div className="py-20 text-center">
                <span className="material-icons text-slate-400 text-5xl mb-4">category</span>
                <p className="text-slate-500 font-medium">Nenhuma categoria encontrada.</p>
              </div>
            )}
          </div>
        </main>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white/95 to-transparent dark:from-background-dark dark:via-background-dark/95">
          <button 
            onClick={() => navigate('/add-category')}
            className="w-full bg-primary hover:bg-primary/90 text-background-dark font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <span className="material-icons">add_circle_outline</span>
            <span>Nova Categoria</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Categories;
