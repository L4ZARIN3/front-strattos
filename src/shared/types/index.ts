export interface User {
  id: string;
  email: string;
  name: string;
  document: string;
  documentType: 'CPF' | 'CNPJ';
  phone: string;
  company?: string;
  businessType?: string;
  birthDate?: string;
  zipCode: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface Balance {
  available_balance: number;
  blocked_balance: number;
  dispute_balance: number;
  total_balance: number;
}

export interface Transaction {
  id: string;
  type: 'pix' | 'credit_card' | 'boleto';
  amount: number;
  status: 'pending' | 'completed' | 'failed';
  description: string;
  createdAt: string;
  applicationId?: string;
}

export interface Application {
  id: string;
  name: string;
  publicKey: string;
  secretKey: string;
  webhookUrl: string;
  webhookEvents: string[];
  tokenPermissions: string[];
  whitelistedIps: string[];
  createdAt: string;
  isActive: boolean;
}

export interface Metrics {
  paidOrders: number;
  totalOrders: number;
  averageTicket: number;
  totalRefunds: number;
  refundPercentage: number;
  rejectedCards: number;
  boletoConversion: number;
  pixConversion: number;
  preChargebacks: number;
  chargebacks: number;
}

// Re-export API types
export * from './api.types';