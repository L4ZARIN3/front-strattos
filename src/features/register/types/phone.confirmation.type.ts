import { ApiGenericResponse422 } from "../../../shared/types/api.types";

/* envio do codigo de confirmação para o email */

export interface SendPhoneConfirmationResponse200 {
    status: true;
    flag: 'CONFIRMATION_CODE_SENT_TO_PHONE';
    message: string;
    data: {
        type: string;
        seconds_to_resend: number;
    }
}

export interface SendPhoneConfirmationResponse429 {
    status: false,
    flag: 'WAIT_FOR_RESEND_CODE',
    message: string,
    data: {
        type: string;
        seconds_to_resend: number;
    }
}

/* alteração de email de confirmação */
export interface PhoneChangeRequestType {
  phone_number: string;
}

export type PhoneChangeFailureResponse = ApiGenericResponse422<PhoneChangeRequestType>;