
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';
import { User } from '../types';

interface ProfileProps {
  user: User;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Force immediate cleanup
      localStorage.clear();
      sessionStorage.clear();

      // Async signOut in background
      supabase.auth.signOut().catch(console.error);

      // Trigger App.tsx cleanup and navigation
      onLogout();
    } catch (err: any) {
      console.error('Logout error:', err.message);
      onLogout();
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white min-h-screen pb-24 h-screen overflow-y-auto">
      <header className="pt-12 px-6 pb-6 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-30">
        <h1 className="text-2xl font-bold tracking-tight">Perfil</h1>
        <button className="bg-surface-light dark:bg-surface-dark p-2 rounded-xl text-slate-500 dark:text-slate-400">
          <span className="material-icons-round">edit</span>
        </button>
      </header>

      <main className="px-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {/* User Card */}
        <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 flex items-center gap-6 shadow-sm border border-slate-100 dark:border-border-dark relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="relative">
            <img
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-primary/10"
              src={user.avatar || 'https://lh3.googleusercontent.com/a/default-user'}
            />
            {user.isPremium && (
              <div className="absolute -top-2 -right-2 bg-primary text-background-dark rounded-full p-1 shadow-lg">
                <span className="material-icons-round text-xs">verified</span>
              </div>
            )}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{user.name}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{user.email}</p>
            <div className="mt-2 text-xs font-semibold px-2 py-0.5 bg-primary/10 text-primary rounded-full inline-block">
              {user.isPremium ? 'Membro Premium' : 'Plano Gratuito'}
            </div>
          </div>
        </div>

        {/* Settings Groups */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1">Conta</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl overflow-hidden border border-slate-100 dark:border-border-dark shadow-sm">
            <button
              onClick={() => navigate('/personal-info')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-border-dark"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                  <span className="material-icons-round">person</span>
                </div>
                <span className="font-semibold">Informações Pessoais</span>
              </div>
              <span className="material-icons-round text-slate-300">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 ml-1">Preferências</h3>
          <div className="bg-white dark:bg-surface-dark rounded-3xl overflow-hidden border border-slate-100 dark:border-border-dark shadow-sm">
            <button
              onClick={() => navigate('/notifications')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors border-b border-slate-100 dark:border-border-dark"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <span className="material-icons-round">notifications</span>
                </div>
                <span className="font-semibold">Notificações</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Personalizar</span>
                <span className="material-icons-round text-slate-300">chevron_right</span>
              </div>
            </button>

            <button
              onClick={() => navigate('/privacy-security')}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <span className="material-icons-round">security</span>
                </div>
                <span className="font-semibold">Privacidade e Segurança</span>
              </div>
              <span className="material-icons-round text-slate-300">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={handleLogout}
            className="w-full py-4 px-6 bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-500 rounded-3xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors"
          >
            <span className="material-icons-round">logout</span>
            Sair da Conta
          </button>
          <p className="text-center text-[10px] text-slate-400 dark:text-slate-600 mt-6 font-medium tracking-tighter uppercase">
            FinTrack OCR v0.0.1 • Produzido por Rafael
          </p>
        </div>
      </main>

      {/* Navigation Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-100 dark:border-border-dark px-8 py-4 flex justify-between items-center z-40">
        <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-icons-round">grid_view</span>
        </button>
        <button onClick={() => navigate('/history')} className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-icons-round">receipt_long</span>
        </button>
        <div className="relative -top-8">
          <button
            onClick={() => navigate('/scanner')}
            className="w-14 h-14 bg-primary rounded-full shadow-lg shadow-primary/40 flex items-center justify-center text-background-dark active:scale-90 transition-transform"
          >
            <span className="material-icons-round text-3xl">add</span>
          </button>
        </div>
        <button onClick={() => navigate('/stats')} className="flex flex-col items-center gap-1 text-slate-400">
          <span className="material-icons-round">bar_chart</span>
        </button>
        <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1 text-primary">
          <span className="material-icons-round">person</span>
        </button>
      </nav>
    </div>
  );
};

export default Profile;
