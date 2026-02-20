
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Category, TransactionType } from '../types';

interface AddCategoryProps {
  onAdd: (c: Omit<Category, 'id'>) => void;
}

const AVAILABLE_ICONS = [
  'restaurant', 'directions_car', 'shopping_cart', 'fitness_center', 
  'payments', 'work', 'flight', 'movie', 'pets', 'school',
  'local_hospital', 'home', 'celebration', 'styler', 'construction',
  'account_balance', 'electric_bolt', 'water_drop', 'wifi', 'smartphone'
];

const AVAILABLE_COLORS = [
  '#1ce36c', '#3b82f6', '#f97316', '#a855f7', '#ef4444', 
  '#14b8a6', '#eab308', '#ec4899', '#6366f1', '#444444'
];

const AddCategory: React.FC<AddCategoryProps> = ({ onAdd }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('category');
  const [selectedColor, setSelectedColor] = useState('#1ce36c');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);

  const handleSave = () => {
    if (!name.trim()) {
      alert('Por favor, insira um nome para a categoria.');
      return;
    }
    onAdd({
      name,
      icon: selectedIcon,
      color: selectedColor,
      type
    });
    navigate('/categories');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-800 dark:text-slate-100 min-h-screen">
      <div className="max-w-[430px] mx-auto min-h-screen flex flex-col relative bg-white dark:bg-background-dark overflow-hidden">
        <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-12 pb-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
          <button onClick={() => navigate('/categories')} className="w-10 h-10 flex items-center justify-start text-primary">
            <span className="material-icons">arrow_back_ios</span>
          </button>
          <h1 className="text-lg font-bold">Nova Categoria</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 overflow-y-auto px-6 py-8 hide-scrollbar pb-32">
          {/* Preview Section */}
          <div className="flex flex-col items-center mb-10">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 mb-4">Preview</p>
            <div className="flex items-center gap-4 p-4 w-full bg-slate-50 dark:bg-slate-800/30 rounded-3xl border border-slate-200 dark:border-primary/10 transition-all duration-300">
              <div 
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition-all duration-500" 
                style={{ backgroundColor: selectedColor }}
              >
                <span className="material-icons text-3xl">{selectedIcon}</span>
              </div>
              <div>
                <h4 className="font-extrabold text-lg text-slate-800 dark:text-slate-100 leading-none mb-1">
                  {name || 'Nome da Categoria'}
                </h4>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                  Tipo: {type === TransactionType.EXPENSE ? 'Despesa' : 'Receita'}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            {/* Name Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Nome</label>
              <input 
                type="text" 
                placeholder="Ex: Assinaturas, Academia..." 
                className="w-full bg-slate-100 dark:bg-white/5 border-none focus:ring-2 focus:ring-primary rounded-2xl py-4 px-5 font-bold placeholder:text-slate-400 dark:text-white"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Type Toggle */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Tipo</label>
              <div className="p-1 bg-slate-100 dark:bg-slate-800/50 rounded-2xl flex items-center">
                <button 
                  onClick={() => setType(TransactionType.EXPENSE)}
                  className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${type === TransactionType.EXPENSE ? 'bg-primary text-background-dark shadow-sm' : 'text-slate-500'}`}
                >
                  Despesa
                </button>
                <button 
                  onClick={() => setType(TransactionType.INCOME)}
                  className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${type === TransactionType.INCOME ? 'bg-primary text-background-dark shadow-sm' : 'text-slate-500'}`}
                >
                  Receita
                </button>
              </div>
            </div>

            {/* Icon Picker */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Escolher Ícone</label>
              <div className="grid grid-cols-5 gap-3">
                {AVAILABLE_ICONS.map(icon => (
                  <button 
                    key={icon}
                    onClick={() => setSelectedIcon(icon)}
                    className={`w-full aspect-square rounded-xl flex items-center justify-center transition-all ${selectedIcon === icon ? 'bg-primary/20 text-primary ring-2 ring-primary' : 'bg-slate-100 dark:bg-white/5 text-slate-400 hover:text-slate-200'}`}
                  >
                    <span className="material-icons-round">{icon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Picker */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Escolher Cor</label>
              <div className="flex flex-wrap gap-3">
                {AVAILABLE_COLORS.map(color => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full transition-all flex items-center justify-center ${selectedColor === color ? 'ring-4 ring-offset-2 ring-offset-background-dark ring-primary scale-110' : 'hover:scale-105'}`}
                    style={{ backgroundColor: color }}
                  >
                    {selectedColor === color && <span className="material-icons text-white text-sm">check</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-white via-white/95 to-transparent dark:from-background-dark dark:via-background-dark/95">
          <button 
            onClick={handleSave}
            className="w-full bg-primary hover:bg-primary/90 text-background-dark font-extrabold py-4 rounded-2xl shadow-xl shadow-primary/25 flex items-center justify-center gap-2 active:scale-95 transition-transform"
          >
            <span className="material-icons">save</span>
            <span>Salvar Categoria</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCategory;
