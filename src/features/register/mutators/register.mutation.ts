import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { ApiError } from "../../../shared/services/api";

import {
    ApiSuccessResponse
} from "../../../shared/types/api.types";

import {
    CodeRequest,
    ConfirmCodeConfirmationResponse200,
    ConfirmCodeFailureResponse
} from "../types/confirmation.type";

import {
    RegisterFailureResponse,
    RegisterResponse200,
    RegisterUserRequestType
} from "../types/register.type";

import {
    PhoneChangeFailureResponse,
    PhoneChangeRequestType,
    SendPhoneConfirmationResponse200,
    SendPhoneConfirmationResponse429
} from "../types/phone.confirmation.type";

import {
    EmailChangeRequestType,
    EmailChangeResponseFailure,
    SendConfirmationCodeToEmailResponse200,
    SendConfirmationCodeToEmailResponse429
} from "../types/email.confirmation.type";

import {
    registerRequest,
    changeEmailConfirmationRequest,
    changePhoneConfirmationRequest,
    confirmEmailConfirmationCodeRequest,
    confirmPhoneConfirmationCodeRequest,
    sendConfirmationCodeToEmailRequest,
    sendConfirmationCodeToPhoneRequest
} from "../services/register.service";


export function useRegisterMutation() {
    return useMutation<
        RegisterResponse200,
        ApiError<RegisterFailureResponse>,
        RegisterUserRequestType
    >({
        mutationFn: (data) => registerRequest(data),
    });
}

/* referente a confirmação de email */
export function useSendConfirmationCodeToEmailMutation(options?: UseMutationOptions<
    SendConfirmationCodeToEmailResponse200,
    ApiError<SendConfirmationCodeToEmailResponse429>,
    void
>) {
    return useMutation<
        SendConfirmationCodeToEmailResponse200,
        ApiError<SendConfirmationCodeToEmailResponse429>,
        void
    >({
        mutationFn: () => sendConfirmationCodeToEmailRequest(),
        ...options,
    });
}

export function useConfirmEmailConfirmationCodeMutation() {
    return useMutation<
        ConfirmCodeConfirmationResponse200,
        ApiError<ConfirmCodeFailureResponse>,
        CodeRequest
    >({
        mutationFn: (data) => confirmEmailConfirmationCodeRequest(data),
    });
}

export function useChangeEmailConfirmationMutation() {
    return useMutation<
        ApiSuccessResponse<unknown>,
        ApiError<EmailChangeResponseFailure>,
        EmailChangeRequestType
    >({
        mutationFn: (data) => changeEmailConfirmationRequest(data),
    });
}

/* referente a confirmação de telefone */
export function useSendConfirmationCodeToPhoneMutation(options?: UseMutationOptions<
    SendPhoneConfirmationResponse200,
    ApiError<SendPhoneConfirmationResponse429>,
    void
>) {
    return useMutation<
        SendPhoneConfirmationResponse200,
        ApiError<SendPhoneConfirmationResponse429>,
        void
    >({
        mutationFn: () => sendConfirmationCodeToPhoneRequest(),
        ...options,
    });
}


export function useConfirmPhoneConfirmationCodeMutation() {
    return useMutation<
        ConfirmCodeConfirmationResponse200,
        ApiError<ConfirmCodeFailureResponse>,
        CodeRequest
    >({
        mutationFn: (data) => confirmPhoneConfirmationCodeRequest(data),
    });
}

export function useChangePhoneConfirmationMutation() {
    return useMutation<
        ApiSuccessResponse<unknown>,
        ApiError<PhoneChangeFailureResponse>,
        PhoneChangeRequestType
    >({
        mutationFn: (data) => changePhoneConfirmationRequest(data),
    });
}