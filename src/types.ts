export type View = 'dashboard' | 'radar' | 'democracy' | 'shield' | 'privacy' | 'profile' | 'banking' | 'peace';

export interface Bandit {
  id: string;
  name: string;
  type: 'Organized Crime' | 'Scammer' | 'Corrupt Official' | 'Phantom Director';
  score: number; // 0-100 (Bandit Score)
  lastKnownActivity: string;
  status: 'Active' | 'Blocked' | 'Wanted';
}

export interface BusinessEntity {
  id: string;
  name: string;
  owner: string;
  capitalSource: string;
  isTransparent: boolean;
  transitAlert: boolean;
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  aiWeight: number; // 1.0 - 2.0
  votesFor: number;
  votesAgainst: number;
  status: 'Discussion' | 'Voting' | 'Passed';
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  currency: string;
  counterparty: string;
  purpose: string;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp: number;
}
