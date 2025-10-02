import { ApiGenericResponse422 } from "../../../shared/types/api.types";

/* envio do codigo de confirmação para o email */
export interface SendConfirmationCodeToEmailResponse200 {
    status: true;
    flag: 'CONFIRMATION_CODE_SENT_TO_EMAIL';
    message: string;
    data: {
        type: 'email';
        seconds_to_resend: number;
    }
}

export interface SendConfirmationCodeToEmailResponse429 {
    status: false;
    flag: 'WAIT_FOR_RESEND_CODE';
    message: string;
    data: {
        type: 'email';
        seconds_to_resend: number;
    }
}

/* alteração de email de confirmação */
export interface EmailChangeRequestType {
  email: string;
}

export type EmailChangeResponseFailure = ApiGenericResponse422<EmailChangeRequestType>;
