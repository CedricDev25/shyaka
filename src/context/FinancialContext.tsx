import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AppState, Transaction, SavingsGoal, AIInsight, UserProfile, AIPersonality, TransactionCategory } from '../types';

interface FinancialContextType extends AppState {
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  updateGoal: (id: string, amount: number) => void;
  updateProfile: (p: Partial<UserProfile>) => void;
  fetchAIAdvice: () => Promise<void>;
  simulateSavings: (category: TransactionCategory, reductionPercent: number) => number;
}

const FinancialContext = createContext<FinancialContextType | undefined>(undefined);

const initialUser: UserProfile = {
  name: 'Alex Wizard',
  email: 'alex@wealthwizard.ai',
  monthlyBudget: 5000,
  netWorth: 125400,
  aiPersonality: AIPersonality.ANALYTICAL,
};

const initialTransactions: Transaction[] = [
  { id: '1', amount: 120, category: TransactionCategory.GROCERIES, description: 'Whole Foods Market', date: '2024-05-01', type: 'expense' },
  { id: '2', amount: 45, category: TransactionCategory.TRANSPORT, description: 'Uber to office', date: '2024-05-02', type: 'expense' },
  { id: '3', amount: 3500, category: TransactionCategory.OTHER, description: 'Monthly Salary', date: '2024-05-01', type: 'income' },
  { id: '4', amount: 1200, category: TransactionCategory.TECH, description: 'New Gaming Monitor', date: '2024-05-03', type: 'expense' },
  { id: '5', amount: 300, category: TransactionCategory.TRAVEL, description: 'Flight booking', date: '2024-04-28', type: 'expense' },
];

const initialGoals: SavingsGoal[] = [
  { id: 'g1', name: 'Emergency Fund', targetAmount: 10000, currentAmount: 4500, deadline: '2024-12-31' },
  { id: 'g2', name: 'Japan Trip 2025', targetAmount: 5000, currentAmount: 1200, deadline: '2025-06-30' },
  { id: 'g3', name: 'New Car', targetAmount: 25000, currentAmount: 2500, deadline: '2026-01-01' },
];

export const FinancialProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(initialUser);
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [goals, setGoals] = useState<SavingsGoal[]>(initialGoals);
  const [insights, setInsights] = useState<AIInsight[]>([]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...t, id: Math.random().toString(36).substr(2, 9) };
    setTransactions(prev => [newTransaction, ...prev]);
    
    // Automatically update net worth
    setUser(prev => ({
      ...prev,
      netWorth: prev.netWorth + (t.type === 'income' ? t.amount : -t.amount)
    }));
  };

  const updateGoal = (id: string, amount: number) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, currentAmount: amount } : g));
  };

  const updateProfile = (p: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...p }));
  };

  const fetchAIAdvice = async () => {
    try {
      const response = await fetch('/api/ai-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactions, goals, personality: user.aiPersonality })
      });
      const insight: AIInsight = await response.json();
      setInsights(prev => [insight, ...prev]);
    } catch (error) {
      console.error('Failed to fetch AI advice:', error);
    }
  };

  const simulateSavings = (category: TransactionCategory, reductionPercent: number) => {
    const categorySpending = transactions
      .filter(t => t.category === category && t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);
    
    return (categorySpending * reductionPercent) / 100;
  };

  return (
    <FinancialContext.Provider value={{
      user, transactions, goals, insights,
      addTransaction, updateGoal, updateProfile, fetchAIAdvice, simulateSavings
    }}>
      {children}
    </FinancialContext.Provider>
  );
};

export const useFinancials = () => {
  const context = useContext(FinancialContext);
  if (!context) throw new Error('useFinancials must be used within a FinancialProvider');
  return context;
};
