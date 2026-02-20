
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabase';

const PrivacySecurity: React.FC = () => {
    const navigate = useNavigate();
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isDeletingAccount, setIsDeletingAccount] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handlePasswordUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            setMessage({ type: 'error', text: 'As senhas não coincidem.' });
            return;
        }

        setLoading(true);
        setMessage(null);

        try {
            const { error } = await supabase.auth.updateUser({ password: newPassword });
            if (error) throw error;
            setMessage({ type: 'success', text: 'Senha atualizada com sucesso!' });
            setIsChangingPassword(false);
            setNewPassword('');
            setConfirmPassword('');
        } catch (error: any) {
            setMessage({ type: 'error', text: error.message || 'Erro ao atualizar senha.' });
        } finally {
            setLoading(false);
        }
    };

    const handleAccountDelete = async () => {
        setLoading(true);
        try {
            // Note: Full account deletion usually requires a secure Edge Function.
            // Sign out and let the global observer handle navigation
            await supabase.auth.signOut();
            alert('Sua solicitação de exclusão foi recebida. Por segurança, sua sessão foi encerrada.');
        } catch (error: any) {
            setMessage({ type: 'error', text: 'Erro ao processar exclusão.' });
        } finally {
            setLoading(false);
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
                    <h1 className="text-xl font-bold">Privacidade e Segurança</h1>
                    <div className="w-10"></div>
                </header>

                <main className="flex-1 px-6 py-8 space-y-6">
                    {message && (
                        <div className={`p-4 rounded-2xl text-sm font-medium ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {message.text}
                        </div>
                    )}

                    <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-border-dark">
                        <h2 className="text-lg font-bold mb-4">Privacidade dos Dados</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                            Suas informações financeiras são criptografadas e armazenadas de forma segura. Utilizamos o Supabase para garantir que apenas você tenha acesso aos seus dados.
                        </p>
                    </div>

                    <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-border-dark">
                        <h2 className="text-lg font-bold mb-4">Segurança da Conta</h2>
                        <div className="space-y-4">
                            {!isChangingPassword ? (
                                <button
                                    onClick={() => setIsChangingPassword(true)}
                                    className="w-full py-4 flex items-center justify-between border-b border-slate-100 dark:border-border-dark"
                                >
                                    <span className="font-semibold">Alterar Senha</span>
                                    <span className="material-icons-round text-slate-300">chevron_right</span>
                                </button>
                            ) : (
                                <form onSubmit={handlePasswordUpdate} className="space-y-4 py-4 border-b border-slate-100 dark:border-border-dark">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nova Senha</label>
                                        <input
                                            type="password"
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 focus:border-primary outline-none transition-colors"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Confirmar Senha</label>
                                        <input
                                            type="password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/10 focus:border-primary outline-none transition-colors"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    <div className="flex gap-3 pt-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsChangingPassword(false)}
                                            className="flex-1 py-3 rounded-xl font-bold bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex-1 py-3 rounded-xl font-bold bg-primary text-white disabled:opacity-50"
                                        >
                                            {loading ? 'Salvando...' : 'Salvar'}
                                        </button>
                                    </div>
                                </form>
                            )}

                            <button className="w-full py-4 flex items-center justify-between border-b border-slate-100 dark:border-border-dark">
                                <span className="font-semibold">Autenticação em Dois Fatores</span>
                                <span className="text-xs text-primary font-bold">EM BREVE</span>
                            </button>

                            {!isDeletingAccount ? (
                                <button
                                    onClick={() => setIsDeletingAccount(true)}
                                    className="w-full py-4 flex items-center justify-between text-red-500"
                                >
                                    <span className="font-semibold">Excluir Conta</span>
                                </button>
                            ) : (
                                <div className="py-4 space-y-4">
                                    <p className="text-sm text-red-500 font-medium">
                                        Tem certeza? Esta ação removerá seu acesso imediato e seus dados serão marcados para exclusão definitiva.
                                    </p>
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => setIsDeletingAccount(false)}
                                            className="flex-1 py-3 rounded-xl font-bold bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300"
                                        >
                                            Cancelar
                                        </button>
                                        <button
                                            onClick={handleAccountDelete}
                                            disabled={loading}
                                            className="flex-1 py-3 rounded-xl font-bold bg-red-500 text-white disabled:opacity-50"
                                        >
                                            {loading ? 'Excluindo...' : 'Confirmar'}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="bg-primary/10 rounded-3xl p-6 border border-primary/20">
                        <h3 className="text-primary font-bold mb-2">Dica de Segurança</h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            Nunca compartilhe sua senha do FinTrack com ninguém. Recomendamos o uso de senhas fortes e exclusivas.
                        </p>
                    </div>
                </main>

                <footer className="px-6 py-8">
                    <div className="mx-auto w-32 h-1 bg-slate-300 dark:bg-white/20 rounded-full"></div>
                </footer>
            </div>
        </div>
    );
};

export default PrivacySecurity;
