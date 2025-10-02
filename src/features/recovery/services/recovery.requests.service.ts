import { apiClient } from '../../../shared/services/api';
import {
  EmailRecoveryRequestType,
  ConfirmRecoveryCodeRequestType,
  VerifyRecoverySessionRequestType,
  VerifyRecoverySessionResponse200,
  ConfirmRecoveryCodeResponse200,
  EmailRecoveryResponse200,
  PhoneRecoveryRequestType,
  PhoneRecoveryResponse200,
} from '../types/recovery.type';


export async function recoveryByEmail(data: EmailRecoveryRequestType): Promise<EmailRecoveryResponse200> {
  return await apiClient.post('/account-recovery/send-email-recovery', { ...data }, { authenticated: false });
}

export async function recoveryByPhone(data: PhoneRecoveryRequestType): Promise<PhoneRecoveryResponse200> {
  return await apiClient.post('/account-recovery/send-phone-recovery', { ...data }, { authenticated: false });
}

export async function verifySessionIsValid(data: VerifyRecoverySessionRequestType): Promise<VerifyRecoverySessionResponse200> {
  return await apiClient.post('/account-recovery/verify-recovery-session', { ...data }, { authenticated: false });
}

export async function confirmRecoveryCode(data: ConfirmRecoveryCodeRequestType): Promise<ConfirmRecoveryCodeResponse200> {
  return await apiClient.post('/account-recovery/confirm-phone-recovery-code', { ...data }, { authenticated: false });
}