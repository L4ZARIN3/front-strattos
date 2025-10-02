import { ApiGenericResponse422 } from "../../../shared/types/api.types";

export interface CodeRequest {
  code: string;
}

export interface ConfirmCodeConfirmationResponse200 {
  status: true;
  message: string;
  next_step?: string;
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

export type PendingAction = "EMAIL_CONFIRMATION" | "PHONE_CONFIRMATION";

export interface RegisterPendingActionsResponse403 {
  status: boolean;
  message: string;
  flag: "PENDING_ACTIONS";
  data: PendingAction[];
}

export const PendingRoutes: Record<PendingAction, string> = {
  EMAIL_CONFIRMATION: "/register/email-confirmation",
  PHONE_CONFIRMATION: "/register/phone-confirmation",
};

export type ConfirmCodeFailureResponse = ApiGenericResponse422<CodeRequest> | ConfirmCodeConfirmationResponse400 | ConfirmCodeConfirmationResponse410;
