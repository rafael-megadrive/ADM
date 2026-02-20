
import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Login from './views/Login';
import Register from './views/Register';
import ForgotPassword from './views/ForgotPassword';
import Dashboard from './views/Dashboard';
import Scanner from './views/Scanner';
import Verification from './views/Verification';
import History from './views/History';
import Profile from './views/Profile';
import PersonalInfo from './views/PersonalInfo';
import Categories from './views/Categories';
import AddCategory from './views/AddCategory';
import Stats from './views/Stats';
import ManualEntry from './views/ManualEntry';
import PrivacySecurity from './views/PrivacySecurity';
import Notifications from './views/Notifications';
import { User, Transaction, Category, TransactionType } from './types';
import { supabase } from './services/supabase';

// Mock Initial Data
const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat1', name: 'Alimentação', icon: 'restaurant', color: '#f97316', type: TransactionType.EXPENSE },
  { id: 'cat2', name: 'Transporte', icon: 'directions_car', color: '#3b82f6', type: TransactionType.EXPENSE },
  { id: 'cat3', name: 'Lazer', icon: 'sports_esports', color: '#a855f7', type: TransactionType.EXPENSE },
  { id: 'cat4', name: 'Saúde', icon: 'medical_services', color: '#ef4444', type: TransactionType.EXPENSE },
  { id: 'cat5', name: 'Moradia', icon: 'home', color: '#14b8a6', type: TransactionType.EXPENSE },
  { id: 'cat6', name: 'Salário', icon: 'account_balance_wallet', color: '#1ce36c', type: TransactionType.INCOME },
];

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't1', description: 'Cafeteria Starbucks', amount: 8.50, date: '2023-10-25', categoryId: 'cat1', type: TransactionType.EXPENSE, isOcrVerified: true, ocrConfidence: 0.95 },
  { id: 't2', description: 'Supermercado Whole Foods', amount: 34.00, date: '2023-10-25', categoryId: 'cat1', type: TransactionType.EXPENSE },
  { id: 't3', description: 'Salário Mensal', amount: 2500.00, date: '2023-10-24', categoryId: 'cat6', type: TransactionType.INCOME },
  { id: 't4', description: 'Assinatura Netflix', amount: 15.00, date: '2023-10-24', categoryId: 'cat3', type: TransactionType.EXPENSE, isOcrVerified: true, ocrConfidence: 0.98 },
];

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [pendingOcrResult, setPendingOcrResult] = useState<any>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const mapAuthUserToProjectUser = (authUser: any): User => {
    const metadata = authUser.user_metadata || {};
    return {
      id: authUser.id,
      name: metadata.full_name || authUser.email?.split('@')[0] || 'User',
      email: authUser.email || '',
      isPremium: false,
      avatar: metadata.avatar_url || 'https://lh3.googleusercontent.com/a/default-user',
      phone: metadata.phone || '',
      location: metadata.location || ''
    };
  };

  useEffect(() => {
    // Initial session check
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setIsAuthenticated(true);
        setUser(mapAuthUserToProjectUser(session.user));
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    };

    checkSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      console.log('Auth Event:', event, !!session);

      if (session?.user) {
        setIsAuthenticated(true);
        setUser(mapAuthUserToProjectUser(session.user));
      } else {
        setIsAuthenticated(false);
        setUser(null);
        // Explicitly navigate to login on sign out to ensure UI updates
        if (event === 'SIGNED_OUT') {
          navigate('/login', { replace: true });
        }
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]); // Add navigate to dependencies for completeness

  const handleUpdateUser = async (updatedFields: Partial<User>): Promise<boolean> => {
    setUser(prev => prev ? { ...prev, ...updatedFields } : null);
    try {
      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: updatedFields.name,
          avatar_url: updatedFields.avatar,
          phone: updatedFields.phone,
          location: updatedFields.location
        }
      });
      if (error) throw error;
      if (data.user) {
        setUser(mapAuthUserToProjectUser(data.user));
        return true;
      }
      return false;
    } catch (err) {
      console.error('Error syncing user metadata:', err);
      return false;
    }
  };

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...t, id: Math.random().toString(36).substring(7) };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const addCategory = (c: Omit<Category, 'id'>) => {
    const newCategory = { ...c, id: Math.random().toString(36).substring(7) };
    setCategories(prev => [...prev, newCategory]);
  };

  // Loading state (initial check)
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center text-primary">
        <span className="material-icons-round animate-spin text-5xl">sync</span>
      </div>
    );
  }

  // Helper for protected routes
  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    if (!isAuthenticated) return <Navigate to="/login" replace />;
    return <div className="page-transition">{children}</div>;
  };

  const PublicRoute = ({ children }: { children: React.ReactNode }) => {
    if (isAuthenticated) return <Navigate to="/dashboard" replace />;
    return <div className="page-transition">{children}</div>;
  };

  return (
    <Routes>
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard user={user!} transactions={transactions} /></ProtectedRoute>} />
      <Route path="/scanner" element={<ProtectedRoute><Scanner onScanComplete={setPendingOcrResult} /></ProtectedRoute>} />
      <Route path="/verification" element={<ProtectedRoute><Verification initialData={pendingOcrResult} onConfirm={addTransaction} /></ProtectedRoute>} />
      <Route path="/history" element={<ProtectedRoute><History transactions={transactions} categories={categories} /></ProtectedRoute>} />
      <Route path="/stats" element={<ProtectedRoute><Stats transactions={transactions} categories={categories} /></ProtectedRoute>} />
      <Route path="/profile" element={
        <ProtectedRoute>
          <Profile
            user={user!}
            onLogout={() => {
              setIsAuthenticated(false);
              setUser(null);
              // Force clear storage again to be safe
              localStorage.clear();
              // In HashRouter, we should target the hash
              window.location.assign('#/login');
            }}
          />
        </ProtectedRoute>
      } />
      <Route path="/personal-info" element={<ProtectedRoute><PersonalInfo user={user!} onUpdate={handleUpdateUser} /></ProtectedRoute>} />
      <Route path="/categories" element={<ProtectedRoute><Categories categories={categories} /></ProtectedRoute>} />
      <Route path="/add-category" element={<ProtectedRoute><AddCategory onAdd={addCategory} /></ProtectedRoute>} />
      <Route path="/manual-entry" element={<ProtectedRoute><ManualEntry onAdd={addTransaction} categories={categories} /></ProtectedRoute>} />
      <Route path="/privacy-security" element={<ProtectedRoute><PrivacySecurity /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />

      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
    </Routes>
  );
};

export default App;
