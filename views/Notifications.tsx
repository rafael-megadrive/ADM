
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface NotificationSetting {
    id: string;
    title: string;
    description: string;
    enabled: boolean;
    icon: string;
    color: string;
}

const Notifications: React.FC = () => {
    const navigate = useNavigate();
    const [settings, setSettings] = useState<NotificationSetting[]>([
        {
            id: 'push',
            title: 'Notificações Push',
            description: 'Alertas gerais sobre sua conta e atividades.',
            enabled: true,
            icon: 'notifications_active',
            color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400'
        },
        {
            id: 'daily',
            title: 'Lembretes Diários',
            description: 'Sugestões para registrar suas despesas do dia.',
            enabled: false,
            icon: 'today',
            color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400'
        },
        {
            id: 'security',
            title: 'Alertas de Segurança',
            description: 'Notificações sobre logins e alterações de senha.',
            enabled: true,
            icon: 'security',
            color: 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400'
        },
        {
            id: 'reports',
            title: 'Relatórios Mensais',
            description: 'Resumo mensal do seu desempenho financeiro.',
            enabled: true,
            icon: 'bar_chart',
            color: 'bg-teal-100 text-teal-600 dark:bg-teal-500/20 dark:text-teal-400'
        }
    ]);

    useEffect(() => {
        const savedSettings = localStorage.getItem('fintrack_notification_settings');
        if (savedSettings) {
            try {
                setSettings(JSON.parse(savedSettings));
            } catch (e) {
                console.error('Failed to load notification settings', e);
            }
        }
    }, []);

    const toggleSetting = (id: string) => {
        const updatedSettings = settings.map(s =>
            s.id === id ? { ...s, enabled: !s.enabled } : s
        );
        setSettings(updatedSettings);
        localStorage.setItem('fintrack_notification_settings', JSON.stringify(updatedSettings));
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen pb-24 h-screen overflow-y-auto">
            <header className="px-6 pt-12 pb-6 flex items-center justify-between sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-30">
                <button
                    onClick={() => navigate('/profile')}
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-white/5 text-primary active:scale-90 transition-transform"
                >
                    <span className="material-icons-round">arrow_back_ios_new</span>
                </button>
                <h1 className="text-xl font-bold">Notificações</h1>
                <div className="w-10"></div>
            </header>

            <main className="px-6 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-white dark:bg-surface-dark rounded-3xl overflow-hidden border border-slate-100 dark:border-border-dark shadow-sm">
                    {settings.map((setting, index) => (
                        <div
                            key={setting.id}
                            className={`px-6 py-5 flex items-center justify-between ${index !== settings.length - 1 ? 'border-b border-slate-50 dark:border-border-dark' : ''
                                }`}
                        >
                            <div className="flex items-center gap-4 flex-1">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${setting.color}`}>
                                    <span className="material-icons-round text-2xl">{setting.icon}</span>
                                </div>
                                <div className="flex-1 pr-4">
                                    <h3 className="font-bold text-slate-900 dark:text-white">{setting.title}</h3>
                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                                        {setting.description}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={() => toggleSetting(setting.id)}
                                className={`w-14 h-8 rounded-full transition-all duration-300 relative ${setting.enabled ? 'bg-primary' : 'bg-slate-200 dark:bg-slate-700'
                                    }`}
                            >
                                <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-300 ${setting.enabled ? 'translate-x-6' : 'translate-x-0'
                                    }`} />
                            </button>
                        </div>
                    ))}
                </div>

                <div className="bg-primary/10 rounded-3xl p-6 border border-primary/20">
                    <h3 className="text-primary font-bold mb-2 flex items-center gap-2">
                        <span className="material-icons-round text-lg">info</span>
                        Sobre as Notificações
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        As notificações push ajudam você a manter o controle das suas finanças em tempo real. Você pode alterar essas preferências a qualquer momento.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default Notifications;
