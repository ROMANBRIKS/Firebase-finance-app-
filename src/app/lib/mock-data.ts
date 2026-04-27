export type TransactionType = 'cash-in' | 'cash-out' | 'transfer' | 'utility' | 'deposit' | 'payment';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  status: 'completed' | 'pending' | 'failed';
}

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    date: '2024-05-15T10:30:00Z',
    description: 'Received from John Doe (M-Pesa)',
    amount: 5000,
    type: 'cash-in',
    category: 'Transfer',
    status: 'completed'
  },
  {
    id: '2',
    date: '2024-05-15T14:20:00Z',
    description: 'Electricity Bill Payment',
    amount: 1200,
    type: 'cash-out',
    category: 'Utility',
    status: 'completed'
  },
  {
    id: '3',
    date: '2024-05-16T09:00:00Z',
    description: 'Cash Deposit at Agent',
    amount: 15000,
    type: 'deposit',
    category: 'Deposit',
    status: 'completed'
  },
  {
    id: '4',
    date: '2024-05-16T18:45:00Z',
    description: 'Netflix Subscription',
    amount: 950,
    type: 'cash-out',
    category: 'Entertainment',
    status: 'completed'
  },
  {
    id: '5',
    date: '2024-05-17T11:15:00Z',
    description: 'Sent to Jane Smith',
    amount: 3000,
    type: 'cash-out',
    category: 'Transfer',
    status: 'completed'
  },
  {
    id: '6',
    date: '2024-05-17T15:30:00Z',
    description: 'Grocery Store Payment',
    amount: 4500,
    type: 'payment',
    category: 'Shopping',
    status: 'completed'
  },
  {
    id: '7',
    date: '2024-05-18T08:20:00Z',
    description: 'Salary Credit',
    amount: 85000,
    type: 'cash-in',
    category: 'Salary',
    status: 'completed'
  },
  {
    id: '8',
    date: '2024-05-18T12:00:00Z',
    description: 'Internet Provider Payment',
    amount: 2500,
    type: 'utility',
    category: 'Utility',
    status: 'completed'
  }
];

export const mockMetrics = {
  totalCashIn: 105000,
  totalCashOut: 12150,
  netProfit: 92850,
  currentBalance: 98400,
  trends: [
    { name: 'Mon', income: 5000, expense: 2000 },
    { name: 'Tue', income: 15000, expense: 5000 },
    { name: 'Wed', income: 2000, expense: 8000 },
    { name: 'Thu', income: 85000, expense: 12000 },
    { name: 'Fri', income: 12000, expense: 4500 },
    { name: 'Sat', income: 5000, expense: 3000 },
    { name: 'Sun', income: 2000, expense: 1500 },
  ],
  categoryDistribution: [
    { name: 'Utilities', value: 3700 },
    { name: 'Transfer', value: 8000 },
    { name: 'Shopping', value: 4500 },
    { name: 'Entertainment', value: 950 },
    { name: 'Other', value: 1200 },
  ]
};