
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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [categories, setCategories] = useState<Category[]>(DEFAULT_CATEGORIES);
  const [pendingOcrResult, setPendingOcrResult] = useState<any>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    console.log('Auth State Change Watcher:', { isAuthenticated, loading, path: location.pathname });
  }, [isAuthenticated, loading, location.pathname]);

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
    // Check initial session
    supabase.auth.getUser().then(({ data: { user: authUser } }) => {
      if (authUser) {
        setIsAuthenticated(true);
        setUser(mapAuthUserToProjectUser(authUser));
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
      setLoading(false);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        setIsAuthenticated(true);
        setUser(mapAuthUserToProjectUser(session.user));
      } else {
        setIsAuthenticated(false);
        setUser(null);
        if (event === 'SIGNED_OUT') {
          navigate('/login');
        }
      }
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  // Handle navigation based on auth state
  useEffect(() => {
    if (!loading) {
      const publicPaths = ['/login', '/register', '/forgot-password'];
      const isPublicPath = publicPaths.includes(location.pathname);

      if (isAuthenticated && isPublicPath) {
        navigate('/dashboard', { replace: true });
      } else if (!isAuthenticated && !isPublicPath && location.pathname !== '/') {
        navigate('/login', { replace: true });
      }
    }
  }, [isAuthenticated, loading, location.pathname, navigate]);

  const handleUpdateUser = async (updatedFields: Partial<User>): Promise<boolean> => {
    // Optimistic local update
    setUser(prev => prev ? { ...prev, ...updatedFields } : null);

    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) throw new Error("No user session");

      const currentMetadata = currentUser.user_metadata || {};

      const { data, error } = await supabase.auth.updateUser({
        data: {
          full_name: updatedFields.name !== undefined ? updatedFields.name : currentMetadata.full_name,
          avatar_url: updatedFields.avatar !== undefined ? updatedFields.avatar : currentMetadata.avatar_url,
          phone: updatedFields.phone !== undefined ? updatedFields.phone : currentMetadata.phone,
          location: updatedFields.location !== undefined ? updatedFields.location : currentMetadata.location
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

  if (loading) {
    return (
      <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center text-primary">
        <span className="material-icons-round animate-spin text-5xl">sync</span>
      </div>
    );
  }

  console.log('Rendering App Routes. Auth:', isAuthenticated, 'Path:', location.pathname);

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={(email) => {
        console.log('Login callback triggered for:', email);
        // The onAuthStateChange will also fire, but we can be proactive
        supabase.auth.getUser().then(({ data: { user: authUser } }) => {
          if (authUser) {
            setUser(mapAuthUserToProjectUser(authUser));
            setIsAuthenticated(true);
          }
        });
      }} />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        path="/dashboard"
        element={isAuthenticated && user ? <Dashboard user={user} transactions={transactions} /> : <div className="min-h-screen bg-background-light dark:bg-background-dark flex items-center justify-center text-primary"><span className="material-icons-round animate-spin text-5xl">sync</span></div>}
      />
      <Route
        path="/scanner"
        element={isAuthenticated ? <Scanner onScanComplete={(result) => setPendingOcrResult(result)} /> : <Navigate to="/login" />}
      />
      <Route
        path="/verification"
        element={isAuthenticated ? <Verification initialData={pendingOcrResult} onConfirm={addTransaction} /> : <Navigate to="/login" />}
      />
      <Route
        path="/history"
        element={isAuthenticated ? <History transactions={transactions} categories={categories} /> : <Navigate to="/login" />}
      />
      <Route
        path="/stats"
        element={isAuthenticated ? <Stats transactions={transactions} categories={categories} /> : <Navigate to="/login" />}
      />
      <Route
        path="/profile"
        element={isAuthenticated && user ? <Profile user={user} onLogout={() => {
          setIsAuthenticated(false);
          setUser(null);
        }} /> : <Navigate to="/login" />}
      />
      <Route
        path="/personal-info"
        element={isAuthenticated ? <PersonalInfo user={user!} onUpdate={handleUpdateUser} /> : <Navigate to="/login" />}
      />
      <Route
        path="/categories"
        element={isAuthenticated ? <Categories categories={categories} /> : <Navigate to="/login" />}
      />
      <Route
        path="/add-category"
        element={isAuthenticated ? <AddCategory onAdd={addCategory} /> : <Navigate to="/login" />}
      />
      <Route
        path="/manual-entry"
        element={isAuthenticated ? <ManualEntry onAdd={addTransaction} categories={categories} /> : <Navigate to="/login" />}
      />
      <Route
        path="/privacy-security"
        element={isAuthenticated ? <PrivacySecurity /> : <Navigate to="/login" />}
      />

      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
    </Routes>
  );
};

export default App;
