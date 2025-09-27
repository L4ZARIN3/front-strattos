import { create } from 'zustand';
import type { Balance, Transaction, Metrics, Application } from '../types';

interface DashboardStore {
  balance: Balance;
  transactions: Transaction[];
  metrics: Metrics;
  applications: Application[];
  selectedAppId: string | null;
  isLoading: boolean;
  
  fetchBalance: () => Promise<void>;
  fetchTransactions: () => Promise<void>;
  fetchMetrics: (appId?: string) => Promise<void>;
  fetchApplications: () => Promise<void>;
  selectApplication: (appId: string | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useDashboardStore = create<DashboardStore>((set, get) => ({
  balance: {
    available_balance: 0,
    blocked_balance: 0,
    dispute_balance: 0,
    total_balance: 0,
  },
  transactions: [],
  metrics: {
    paidOrders: 0,
    totalOrders: 0,
    averageTicket: 0,
    totalRefunds: 0,
    refundPercentage: 0,
    rejectedCards: 0,
    boletoConversion: 0,
    pixConversion: 0,
    preChargebacks: 0,
    chargebacks: 0,
  },
  applications: [],
  selectedAppId: null,
  isLoading: false,

  fetchBalance: async () => {
    set({ isLoading: true });
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const mockBalance: Balance = {
        available_balance: 125450.30,
        blocked_balance: 8750.00,
        dispute_balance: 1200.50,
        total_balance: 135400.80,
      };

      set({ balance: mockBalance, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  fetchTransactions: async () => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const mockTransactions: Transaction[] = [
        {
          id: '1',
          type: 'pix',
          amount: 150.00,
          status: 'completed',
          description: 'Pagamento recebido via PIX',
          createdAt: new Date().toISOString(),
          applicationId: 'app1',
        },
        {
          id: '2',
          type: 'credit_card',
          amount: 89.90,
          status: 'completed',
          description: 'Pagamento com cartão de crédito',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          applicationId: 'app1',
        },
        {
          id: '3',
          type: 'boleto',
          amount: 250.00,
          status: 'pending',
          description: 'Boleto aguardando pagamento',
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          applicationId: 'app2',
        },
      ];

      set({ transactions: mockTransactions });
    } catch (error) {
      throw error;
    }
  },

  fetchMetrics: async (appId?: string) => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const mockMetrics: Metrics = {
        paidOrders: 1247,
        totalOrders: 1398,
        averageTicket: 127.85,
        totalRefunds: 23,
        refundPercentage: 1.8,
        rejectedCards: 87,
        boletoConversion: 78.5,
        pixConversion: 95.2,
        preChargebacks: 3,
        chargebacks: 1,
      };

      set({ metrics: mockMetrics });
    } catch (error) {
      throw error;
    }
  },

  fetchApplications: async () => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 400));
      
      const mockApps: Application[] = [
        {
          id: 'app1',
          name: 'loja-online',
          publicKey: 'pk_live_51234567890abcdef',
          secretKey: 'sk_live_51234567890abcdef',
          webhookUrl: 'https://minhaloja.com/webhook',
          webhookEvents: ['payment.approved', 'payment.rejected'],
          whitelistedIps: ['192.168.1.1', '203.45.67.89'],
          createdAt: new Date().toISOString(),
          isActive: true,
        },
        {
          id: 'app2',
          name: 'app-delivery',
          publicKey: 'pk_live_abcdef1234567890',
          secretKey: 'sk_live_abcdef1234567890',
          webhookUrl: 'https://delivery.com/webhook',
          webhookEvents: ['payment.approved', 'chargeback.created'],
          whitelistedIps: ['45.67.89.123'],
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          isActive: true,
        },
      ];

      set({ applications: mockApps });
    } catch (error) {
      throw error;
    }
  },

  selectApplication: (appId: string | null) => {
    set({ selectedAppId: appId });
    get().fetchMetrics(appId || undefined);
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },
}));