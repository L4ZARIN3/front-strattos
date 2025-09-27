export const APP_NAME = 'PaymentGateway';

export const COLORS = {
  primary: '#3B82F6',
  primaryDark: '#1E40AF',
  secondary: '#1E293B',
  accent: '#0F172A',
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  gray: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    500: '#64748B',
    700: '#334155',
    900: '#0F172A'
  }
} as const;

export const DOCUMENT_TYPES = {
  CPF: 'CPF',
  CNPJ: 'CNPJ'
} as const;

export const TRANSACTION_TYPES = {
  PIX: 'pix',
  CREDIT_CARD: 'credit_card',
  BOLETO: 'boleto'
} as const;

export const WEBHOOK_EVENTS = [
  'payment.created',
  'payment.approved',
  'payment.rejected',
  'payment.refunded',
  'chargeback.created',
  'dispute.created'
] as const;

export const TOKEN_PERMISSIONS = [
  'pix.read',
  'pix.write',
  'pix.send',
  'st.pix.send.read',
  'webhook.write',
  'webhook.read',
  'st.balance.read'
] as const;

export const WEBHOOK_ACTIONS = [
  'pix.read',
  'pix.write', 
  'pix.send',
  'st.pix.send.read',
  'webhook.write',
  'webhook.read',
  'st.balance.read'
] as const;