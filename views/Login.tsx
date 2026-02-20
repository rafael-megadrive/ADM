
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';

interface LoginProps {
  onLogin: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;

      if (data.user) {
        // App.tsx handles state via onAuthStateChange
        onLogin(email);
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao entrar. Verifique suas credenciais.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_#135bec_0%,_transparent_40%),_radial-gradient(circle_at_80%_70%,_#135bec_0%,_transparent_40%)]"></div>
        <svg className="absolute top-0 left-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern height="40" id="grid" patternUnits="userSpaceOnUse" width="40">
              <path className="text-primary" d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5"></path>
            </pattern>
          </defs>
          <rect fill="url(#grid)" height="100%" width="100%"></rect>
        </svg>
      </div>

      <main className="w-full max-w-md z-10 flex flex-col items-center">
        <div className="mb-10 text-center">
          <div className="bg-primary/20 p-4 rounded-2xl inline-block mb-4">
            <span className="material-icons-round text-primary text-4xl">document_scanner</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Entrar</h1>
          <p className="text-slate-500 dark:text-slate-400">Acesse sua conta para gerenciar gastos</p>
        </div>

        {error && (
          <div className="w-full bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm mb-6 flex items-center gap-3">
            <span className="material-icons-round">error_outline</span>
            {error}
          </div>
        )}

        <form className="w-full space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1" htmlFor="email">E-mail</label>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">alternate_email</span>
              <input
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-slate-900 dark:text-white"
                id="email"
                placeholder="seu@email.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300" htmlFor="password">Senha</label>
              <button
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="text-xs font-semibold text-primary hover:opacity-80"
              >
                Esqueceu a senha?
              </button>
            </div>
            <div className="relative">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">lock</span>
              <input
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded-xl py-4 pl-12 pr-12 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-slate-900 dark:text-white"
                id="password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200" type="button">
                <span className="material-icons-round text-xl">visibility</span>
              </button>
            </div>
          </div>

          <button
            disabled={loading}
            className={`w-full ${loading ? 'opacity-70 cursor-not-allowed' : 'bg-primary hover:bg-primary/90'} text-background-dark font-extrabold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2`}
          >
            <span>{loading ? 'Entrando...' : 'Entrar'}</span>
            {!loading && <span className="material-icons-round text-xl">login</span>}
          </button>
        </form>

        <div className="w-full flex items-center gap-4 my-8">
          <div className="h-[1px] flex-1 bg-slate-200 dark:bg-border-dark"></div>
          <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">Ou entre com</span>
          <div className="h-[1px] flex-1 bg-slate-200 dark:bg-border-dark"></div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <button className="flex items-center justify-center gap-3 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark py-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMdRlbaiy6FiWygK0AN_GeYBG6lJ03DqT5ihMT4w0mAFr50ACBa908u8hXu8wvDpcgDDHZgfboiN4cAQyqLIrQyYcx6WE8knlqS3lf5P37ZhCPoptgvWb2lx_iqyeuBi4OxIjzL4HRWxQI0JXtUyOzPi_M75e4wi4I0qc0RlNJ6sZGmmT7HvKRFrCMTgh7ZjpOsVLBd4t968R9BxykXPmmMg-7965S2Tqvh-OeDzOCPPbYaUGcYrYAYyzkGtXDQ3wuwRRNMe1TsQgG" />
            <span className="text-sm font-semibold">Google</span>
          </button>
          <button className="flex items-center justify-center gap-3 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark py-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shadow-sm">
            <svg className="w-5 h-5 dark:fill-white fill-slate-900" viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"></path>
            </svg>
            <span className="text-sm font-semibold">Apple</span>
          </button>
        </div>

        <p className="mt-12 text-sm text-slate-500 dark:text-slate-400">
          Não tem uma conta?
          <button onClick={() => navigate('/register')} className="text-primary font-bold hover:underline ml-1">Criar Conta</button>
        </p>
      </main>
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-300 dark:bg-slate-700 rounded-full opacity-50 z-20"></div>
    </div>
  );
};

export default Login;
