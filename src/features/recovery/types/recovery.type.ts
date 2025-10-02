import { ApiGenericResponse422, ApiGenericResponse500 } from "../../../shared/types";

export interface EmailRecoveryRequestType {
    email: string;
}

export interface PhoneRecoveryRequestType {
    phone_number: string;
}

export interface EmailRecoveryResponse200 {
    status: true;
    flag: 'EMAIL_RECOVERY_SENT';
    message: string;
}

export interface PhoneRecoveryResponse200 {
    status: true;
    flag: 'PHONE_RECOVERY_SENT';
    message: string;
}

export type EmailRecoveryFailureResponse = ApiGenericResponse422<EmailRecoveryRequestType> | ApiGenericResponse500;
export type PhoneRecoveryFailureResponse = ApiGenericResponse422<PhoneRecoveryRequestType> | ApiGenericResponse500;

export interface VerifyRecoverySessionRequestType {
    session: string;
}

export interface VerifyRecoverySessionResponse200 {
    status: true;
    flag: 'SESSION_VERIFIED';
    message: string;
}

export interface VerifyRecoverySessionResponse400 {
    status: false;
    flag: 'SESSION_EXPIRED';
    message: string;
    data: [];
}

export interface VerifyRecoverySessionResponse401 {
    status: false;
    flag: 'SESSION_NOT_FOUND';
    message: string;
    data: [];
}

export type VerifyRecoverySessionFailureResponse = ApiGenericResponse422<VerifyRecoverySessionRequestType> | VerifyRecoverySessionResponse400 | VerifyRecoverySessionResponse401;

export interface ConfirmRecoveryCodeRequestType {
    session: string;
    code: string;
    password: string;
    password_confirmation: string;
}

export interface ConfirmRecoveryCodeResponse200 {
    status: true;
    flag: 'PASSSWORD_CHANGED_SUCCESSFULLY';
    message: string;
}

export interface ConfirmCodeConfirmationResponse410 {
  status: false;
  flag: 'EXCEEDED_CODE_ATTEMPTS';
  message: string;
  data: [];
}

export interface ConfirmCodeConfirmationResponse400 {
  status: false;
  flag: 'INVALID_CONFIRMATION_CODE';
  message: string;
  data: [
    can_retry: boolean,
  ];
}

export type ConfirmCodeConfirmationFailureResponse = ApiGenericResponse422<ConfirmRecoveryCodeRequestType> |ConfirmCodeConfirmationResponse410 | ConfirmCodeConfirmationResponse400 | ApiGenericResponse500;