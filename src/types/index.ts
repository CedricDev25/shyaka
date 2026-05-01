/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum TransactionCategory {
  GROCERIES = 'Groceries',
  TECH = 'Tech',
  TRAVEL = 'Travel',
  ENTERTAINMENT = 'Entertainment',
  DINING = 'Dining',
  UTILITIES = 'Utilities',
  HEALTH = 'Health',
  TRANSPORT = 'Transport',
  OTHER = 'Other',
}

export enum AIPersonality {
  STRICT = 'Strict Coach',
  ENCOURAGING = 'Encouraging Mentor',
  ANALYTICAL = 'Analytical Advisor',
}

export interface Transaction {
  id: string;
  amount: number;
  category: TransactionCategory;
  description: string;
  date: string;
  type: 'expense' | 'income';
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
}

export interface AIInsight {
  id: string;
  timestamp: string;
  advice: string;
  category: 'spending' | 'savings' | 'opportunity';
}

export interface UserProfile {
  name: string;
  email: string;
  monthlyBudget: number;
  netWorth: number;
  aiPersonality: AIPersonality;
}

export interface AppState {
  user: UserProfile;
  transactions: Transaction[];
  goals: SavingsGoal[];
  insights: AIInsight[];
}
