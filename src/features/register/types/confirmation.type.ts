import { ApiGenericResponse422 } from "../../../shared/types/api.types";

export interface RegisterSendCodeConfirmation200Response {
  status: boolean,
  message: string,
  data: {
    seconds_to_resend: number;
  }
}

export interface RegisterSendCodeConfirmation429Response {
    status: boolean,
    flag: string,
    message: string,
    data: {
        type: string,
        seconds_to_resend: number;
    }
}

export interface CodeRequest {
  code: string;
}

export interface RegisterVerifyCodeConfirmation200Response {
  status: boolean;
  message: string;
  next_step?: string;
}

export interface RegisterVerifyCodeConfirmation400Response {
  status: boolean;
  flag: string;
  message: string;
  data: null;
}

export type PendingAction = "EMAIL_CONFIRMATION" | "PHONE_CONFIRMATION";

export interface RegisterPendingActions403Response {
  status: boolean;
  message: string;
  flag: "PENDING_ACTIONS";
  data: PendingAction[];
}

export const PendingRoutes: Record<PendingAction, string> = {
  EMAIL_CONFIRMATION: "/register/email-confirmation",
  PHONE_CONFIRMATION: "/register/phone-confirmation",
};

export type VerifyEmailResponse =
  | RegisterVerifyCodeConfirmation200Response
  | RegisterVerifyCodeConfirmation400Response
  | ApiGenericResponse422;