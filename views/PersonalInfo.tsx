
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

interface PersonalInfoProps {
  user: User;
  onUpdate: (updatedFields: Partial<User>) => Promise<boolean>;
}

const PersonalInfo: React.FC<PersonalInfoProps> = ({ user, onUpdate }) => {
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || '');
  const [location, setLocation] = useState(user.location || '');
  const [avatar, setAvatar] = useState(user.avatar);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const success = await onUpdate({
        name,
        email,
        phone,
        location,
        avatar
      });

      if (success) {
        setMessage({ type: 'success', text: 'Informações salvas com sucesso!' });
        setTimeout(() => navigate('/profile'), 1500);
      } else {
        setMessage({ type: 'error', text: 'Erro ao salvar informações. Tente novamente.' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Erro de conexão com o servidor.' });
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="max-w-md mx-auto flex flex-col min-h-screen">
        <header className="px-6 pt-12 pb-4 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
          <button
            onClick={() => navigate('/profile')}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-white/5 text-primary active:scale-90 transition-transform"
          >
            <span className="material-icons-round">arrow_back_ios_new</span>
          </button>
          <h1 className="text-xl font-bold">Informações Pessoais</h1>
          <div className="w-10"></div>
        </header>

        <main className="flex-1 px-6 py-8 space-y-8">
          {message && (
            <div className={`p-4 rounded-2xl text-center text-sm font-bold ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message.text}
            </div>
          )}

          <div className="flex flex-col items-center mb-10">
            <div className="relative">
              <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-primary to-emerald-800">
                <img alt="Perfil" className="w-full h-full rounded-full object-cover border-4 border-background-dark" src={avatar || 'https://lh3.googleusercontent.com/a/default-user'} />
              </div>
              <input
                type="file"
                id="avatar-input"
                className="hidden"
                accept="image/*"
                onChange={handleImageChange}
              />
              <button
                onClick={() => document.getElementById('avatar-input')?.click()}
                className="absolute bottom-1 right-1 bg-primary text-background-dark w-8 h-8 rounded-full shadow-lg flex items-center justify-center transition-transform active:scale-90"
              >
                <span className="material-icons-round text-sm">photo_camera</span>
              </button>
            </div>
            <p className="mt-4 text-xs font-bold text-primary uppercase tracking-widest cursor-pointer" onClick={() => document.getElementById('avatar-input')?.click()}>
              Alterar Foto de Perfil
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Nome Completo</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person_outline</span>
                <input
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all font-medium"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="text"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">E-mail</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail_outline</span>
                <input
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all font-medium"
                  value={email}
                  disabled
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Telefone</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">phone_iphone</span>
                <input
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all font-medium"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  placeholder="(00) 00000-0000"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Localização</label>
              <div className="relative">
                <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">location_on</span>
                <input
                  className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary outline-none transition-all font-medium"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  type="text"
                  placeholder="Cidade, Estado"
                />
              </div>
            </div>
          </div>
        </main>

        <footer className="px-6 py-8">
          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-primary hover:bg-primary/90 text-background-dark font-extrabold py-5 rounded-2xl shadow-xl shadow-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="material-icons-round animate-spin">sync</span>
            ) : (
              <span className="material-icons-round">save</span>
            )}
            {loading ? 'Salvando...' : 'Salvar Alterações'}
          </button>
          <div className="mt-8 mx-auto w-32 h-1 bg-slate-300 dark:bg-white/20 rounded-full"></div>
        </footer>
      </div>
    </div>
  );
};

export default PersonalInfo;
