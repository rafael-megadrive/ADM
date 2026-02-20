
export enum TransactionType {
  EXPENSE = 'expense',
  INCOME = 'income'
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: TransactionType;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  categoryId: string;
  type: TransactionType;
  isOcrVerified?: boolean;
  ocrConfidence?: number;
  receiptImage?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  isPremium: boolean;
  avatar: string;
  phone?: string;
  location?: string;
}

export type AppView = 'login' | 'register' | 'forgot-password' | 'dashboard' | 'scanner' | 'verification' | 'history' | 'profile' | 'categories' | 'manual-entry' | 'personal-info' | 'privacy-security' | 'notifications';
