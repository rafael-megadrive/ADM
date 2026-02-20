
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Transaction, TransactionType } from '../types';

interface DashboardProps {
  user: User;
  transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, transactions }) => {
  const navigate = useNavigate();

  const totalBalance = transactions.reduce((acc, t) => {
    return t.type === TransactionType.INCOME ? acc + t.amount : acc - t.amount;
  }, 0);

  const income = transactions
    .filter(t => t.type === TransactionType.INCOME)
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === TransactionType.EXPENSE)
    .reduce((acc, t) => acc + t.amount, 0);

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-display">
      <div className="h-12 w-full"></div>
      <main className="px-5 pb-32 max-w-md mx-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <p className="text-sm text-primary/80 font-semibold uppercase tracking-wider">Bem-vindo de volta</p>
            <h1 className="text-2xl font-bold">{user.name}</h1>
          </div>
          <div className="relative cursor-pointer" onClick={() => navigate('/profile')}>
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/20">
              <img alt="Perfil" className="w-full h-full object-cover" src={user.avatar} />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-background-dark"></div>
          </div>
        </header>

        <section className="bg-primary/10 dark:bg-primary/5 border border-primary/20 p-6 rounded-3xl mb-6 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mb-1">Saldo Total</p>
          <h2 className="text-4xl font-extrabold tracking-tight">R$ {totalBalance.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</h2>
          <div className="flex items-center mt-4 space-x-2">
            <span className="flex items-center text-xs font-bold text-primary bg-primary/20 px-2 py-1 rounded-full">
              <span className="material-icons-round text-sm mr-1">trending_up</span>
              +12.5%
            </span>
            <span className="text-xs text-slate-500">vs. mês passado</span>
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center mb-2">
              <div className="p-2 bg-primary/10 rounded-lg mr-3">
                <span className="material-icons-round text-primary text-xl">south_west</span>
              </div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Receitas</span>
            </div>
            <p className="text-lg font-bold">R$ {income.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="bg-white dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center mb-2">
              <div className="p-2 bg-orange-500/10 rounded-lg mr-3">
                <span className="material-icons-round text-orange-500 text-xl">north_east</span>
              </div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Despesas</span>
            </div>
            <p className="text-lg font-bold">R$ {expenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>

        <section className="mb-8">
          <div className="flex justify-between items-end mb-6">
            <h3 className="text-lg font-bold">Análise de Gastos</h3>
            <button onClick={() => navigate('/stats')} className="text-primary text-sm font-semibold hover:underline">Ver Detalhes</button>
          </div>
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48 mb-8">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle className="text-slate-200 dark:text-slate-800" cx="18" cy="18" fill="transparent" r="16" stroke="currentColor" strokeWidth="3"></circle>
                <circle cx="18" cy="18" fill="transparent" r="16" stroke="#1ce36c" strokeWidth="3" strokeDasharray="68 100" strokeLinecap="round"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">Gasto</p>
                <p className="text-2xl font-extrabold">68%</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4 w-full">
              {[
                { label: 'Compras', val: '1.200', color: 'bg-primary' },
                { label: 'Alimentação', val: '840', color: 'bg-slate-400' },
                { label: 'Transporte', val: '450', color: 'bg-slate-600' },
                { label: 'Serviços', val: '350', color: 'bg-slate-800' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center">
                  <div className={`w-3 h-3 rounded-full ${item.color} mr-3`}></div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{item.label}</span>
                    <span className="text-sm font-bold">R$ {item.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold">Recibos Recentes</h3>
            <button 
              onClick={() => navigate('/history')}
              className="text-slate-500 text-xs font-semibold uppercase tracking-widest hover:text-primary transition-colors"
            >
              Ver Todos
            </button>
          </div>
          <div className="space-y-4">
            {recentTransactions.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-4 bg-white dark:bg-slate-800/30 rounded-2xl border border-slate-100 dark:border-white/5 shadow-sm">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center mr-3">
                    <span className="material-icons-round text-slate-500">
                      {t.type === TransactionType.INCOME ? 'account_balance_wallet' : 'shopping_bag'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold truncate max-w-[120px]">{t.description}</p>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">
                      {t.isOcrVerified ? 'OCR Confirmado' : 'Entrada Manual'} • {new Date(t.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className={`text-sm font-extrabold ${t.type === TransactionType.INCOME ? 'text-primary' : 'text-red-500'}`}>
                  {t.type === TransactionType.INCOME ? '+' : '-'}R$ {t.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[94%] max-w-md bg-white/80 dark:bg-surface/90 backdrop-blur-xl rounded-full border border-slate-200 dark:border-card-border shadow-2xl px-4 py-3 z-50">
        <div className="flex justify-between items-center">
          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-icons-round">dashboard</span>
            <span className="w-1 h-1 bg-primary rounded-full"></span>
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

export default Dashboard;
