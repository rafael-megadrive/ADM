
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          }
        }
      });

      if (authError) throw authError;

      if (data.user) {
        alert('Cadastro realizado com sucesso! Verifique seu e-mail para confirmar a conta.');
        navigate('/login', { replace: true });
      }
    } catch (err: any) {
      setError(err.message || 'Erro ao realizar cadastro.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen flex flex-col justify-between selection:bg-primary/30">
      <header className="pt-12 px-6 pb-4 flex items-center max-w-md mx-auto w-full">
        <button onClick={() => navigate('/login')} className="w-10 h-10 flex items-center justify-start text-slate-600 dark:text-slate-400">
          <span className="material-icons-round text-2xl">arrow_back_ios</span>
        </button>
      </header>

      <main className="flex-grow px-8 pt-4 pb-12 flex flex-col max-w-md mx-auto w-full">
        <div className="mb-10">
          <h1 className="text-3xl font-extrabold tracking-tight mb-2">Criar Conta</h1>
          <p className="text-slate-500 dark:text-primary/60 font-medium">
            Organize suas finanças automaticamente com tecnologia OCR.
          </p>
        </div>

        {error && (
          <div className="w-full bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-sm mb-6 flex items-center gap-3">
            <span className="material-icons-round">error_outline</span>
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Nome</label>
            <div className="relative group">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person</span>
              <input
                className="w-full bg-white dark:bg-primary/5 border border-slate-200 dark:border-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="Seu nome completo"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">E-mail</label>
            <div className="relative group">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">alternate_email</span>
              <input
                className="w-full bg-white dark:bg-primary/5 border border-slate-200 dark:border-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="exemplo@email.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 ml-1">Senha</label>
            <div className="relative group">
              <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">lock_open</span>
              <input
                className="w-full bg-white dark:bg-primary/5 border border-slate-200 dark:border-primary/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all"
                placeholder="Mínimo 8 caracteres"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            disabled={loading}
            className={`w-full ${loading ? 'opacity-70 cursor-not-allowed' : 'bg-primary hover:bg-primary/90'} text-background-dark font-extrabold py-5 rounded-2xl shadow-xl shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 mt-4`}
            type="submit"
          >
            <span>{loading ? 'Cadastrando...' : 'Cadastrar'}</span>
            {!loading && <span className="material-icons-round text-xl">arrow_forward</span>}
          </button>
        </form>
      </main>

      <footer className="py-8 px-6 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Já tem uma conta?
          <button onClick={() => navigate('/login')} className="text-primary font-bold ml-1 hover:underline">Entrar</button>
        </p>
      </footer>
    </div>
  );
};

export default Register;
