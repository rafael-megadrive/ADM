
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Transaction, TransactionType } from '../types';

interface VerificationProps {
  initialData: any;
  onConfirm: (t: Omit<Transaction, 'id'>) => void;
}

const Verification: React.FC<VerificationProps> = ({ initialData, onConfirm }) => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(initialData?.amount?.toString() || '0,00');
  const [merchant, setMerchant] = useState(initialData?.merchant || '');
  const [date, setDate] = useState(initialData?.date || new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState(initialData?.category || 'Alimentação');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);

  const handleConfirm = () => {
    onConfirm({
      description: merchant,
      amount: parseFloat(amount.replace(',', '.')),
      date: date,
      categoryId: 'cat1', // Mock ID
      type: type,
      isOcrVerified: true,
      ocrConfidence: initialData?.confidence || 0.98,
      receiptImage: initialData?.image
    });
    navigate('/dashboard');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">
      <header className="sticky top-0 z-30 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-12 flex items-center justify-between">
        <button 
          onClick={() => navigate('/scanner')}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors"
        >
          <span className="material-icons text-slate-700 dark:text-slate-300">chevron_left</span>
        </button>
        <h1 className="text-lg font-bold tracking-tight">Verificar Transação</h1>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-colors">
          <span className="material-icons text-slate-700 dark:text-slate-300">help_outline</span>
        </button>
      </header>

      <main className="pb-32 px-4 max-w-md mx-auto">
        <section className="mt-2">
          <div className="relative group">
            <div className="relative overflow-hidden rounded-3xl bg-slate-200 dark:bg-slate-800 aspect-[4/3] shadow-2xl border border-slate-200/50 dark:border-white/5">
              <img 
                alt="Scan do Recibo" 
                className="w-full h-full object-cover opacity-90" 
                src={initialData?.image || "https://picsum.photos/800/600"} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-primary border border-primary/30">OCR Ativo</span>
                <button className="w-8 h-8 flex items-center justify-center bg-white/10 backdrop-blur-md rounded-full text-white">
                  <span className="material-icons text-sm">fullscreen</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 space-y-6">
          <div className="p-1 bg-slate-200 dark:bg-white/5 rounded-2xl flex">
            <button 
              onClick={() => setType(TransactionType.EXPENSE)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${type === TransactionType.EXPENSE ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'text-slate-500'}`}
            >
              Despesa
            </button>
            <button 
              onClick={() => setType(TransactionType.INCOME)}
              className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${type === TransactionType.INCOME ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'text-slate-500'}`}
            >
              Receita
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-primary/70 ml-1">Valor</label>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-extrabold text-slate-400 group-focus-within:text-primary transition-colors">R$</span>
              <input 
                className="w-full bg-slate-100 dark:bg-white/5 border-2 border-transparent focus:border-primary/50 focus:ring-0 rounded-2xl py-5 pl-14 pr-4 text-4xl font-extrabold text-slate-900 dark:text-white transition-all" 
                type="text" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-primary/70 ml-1">Estabelecimento / Descrição</label>
            <div className="relative">
              <input 
                className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:border-primary focus:ring-0 rounded-2xl py-4 px-4 text-base font-medium text-slate-900 dark:text-white transition-all" 
                type="text" 
                value={merchant}
                onChange={(e) => setMerchant(e.target.value)}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 material-icons text-primary text-xl">auto_fix_high</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-primary/70 ml-1">Data</label>
              <div className="relative">
                <input 
                  className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:border-primary focus:ring-0 rounded-2xl py-4 px-4 text-sm font-medium text-slate-900 dark:text-white transition-all" 
                  type="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-primary/70 ml-1">Categoria</label>
              <div className="relative">
                <select 
                  className="w-full appearance-none bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 focus:border-primary focus:ring-0 rounded-2xl py-4 px-4 text-sm font-medium text-slate-900 dark:text-white transition-all"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Alimentação</option>
                  <option>Restaurante</option>
                  <option>Transporte</option>
                  <option>Saúde</option>
                  <option>Outros</option>
                </select>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 material-icons text-slate-400 text-lg pointer-events-none">expand_more</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 rounded-2xl p-4 border border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="material-icons text-primary text-sm">info</span>
              </div>
              <p className="text-[13px] text-slate-600 dark:text-slate-400 leading-snug">
                Nível de confiança <span className="font-bold text-primary">{(initialData?.confidence * 100 || 98).toFixed(0)}%</span>. Dados extraídos automaticamente com base na imagem do recibo.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light dark:via-background-dark to-transparent pt-10 flex justify-center">
        <div className="w-full max-w-md">
          <button 
            onClick={handleConfirm}
            className="w-full bg-primary hover:bg-primary/90 text-background-dark font-extrabold py-5 rounded-2xl shadow-[0_8px_30px_rgb(28,227,108,0.3)] flex items-center justify-center gap-3 transition-transform active:scale-[0.98]"
          >
            <span className="material-icons">check_circle</span>
            <span>Confirmar e Salvar</span>
          </button>
          <div className="mt-8 mx-auto w-32 h-1 bg-slate-300 dark:bg-white/20 rounded-full"></div>
        </div>
      </footer>
    </div>
  );
};

export default Verification;
