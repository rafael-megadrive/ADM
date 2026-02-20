
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[375px] mx-auto flex flex-col min-h-[90vh] relative">
        <div className="flex items-center pt-4 mb-12">
          <button onClick={() => navigate('/login')} className="p-2 -ml-2 text-primary hover:bg-primary/10 rounded-full transition-colors">
            <span className="material-icons-round text-2xl">arrow_back_ios_new</span>
          </button>
        </div>

        <div className="flex-grow flex flex-col">
          <div className="mb-8 flex justify-center">
            <div className="w-20 h-20 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center">
              <span className="material-icons-round text-primary text-4xl">lock_reset</span>
            </div>
          </div>

          <div className="space-y-3 mb-10 text-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Esqueci minha senha
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed">
              Insira seu e-mail para receber as instruções de recuperação.
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 ml-1">E-mail</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail_outline</span>
                <input className="block w-full pl-11 pr-4 py-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-700 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all" placeholder="exemplo@financas.com" type="email"/>
              </div>
            </div>
            <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
              <span>Enviar Código</span>
              <span className="material-icons-round text-lg">send</span>
            </button>
          </div>
        </div>

        <div className="mt-auto pt-8 pb-4 text-center">
          <button onClick={() => navigate('/login')} className="inline-flex items-center gap-2 text-primary font-semibold hover:underline decoration-2 underline-offset-4">
            <span className="material-icons-round text-sm">login</span>
            Voltar para o Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
