import { useMutation, UseMutationOptions } from "@tanstack/react-query";
import { ApiError } from "../../../shared/services/api";
import { confirmRecoveryCode, recoveryByEmail, recoveryByPhone, verifySessionIsValid } from "../services/recovery.requests.service";
import {
    ConfirmCodeConfirmationFailureResponse,
    ConfirmRecoveryCodeRequestType,
    ConfirmRecoveryCodeResponse200,
    EmailRecoveryFailureResponse,
    EmailRecoveryRequestType,
    EmailRecoveryResponse200,
    PhoneRecoveryFailureResponse,
    PhoneRecoveryRequestType,
    PhoneRecoveryResponse200,
    VerifyRecoverySessionFailureResponse,
    VerifyRecoverySessionRequestType,
    VerifyRecoverySessionResponse200
} from "../types/recovery.type";


export function useRecoveryByEmailMutation() {
    return useMutation<
        EmailRecoveryResponse200,
        ApiError<EmailRecoveryFailureResponse>,
        EmailRecoveryRequestType
    >({
        mutationFn: (data) => recoveryByEmail(data),
    });
}


export function useRecoveryByPhoneMutation() {
    return useMutation<
        PhoneRecoveryResponse200,
        ApiError<PhoneRecoveryFailureResponse>,
        PhoneRecoveryRequestType
    >({
        mutationFn: (data) => recoveryByPhone(data),
    });
}

export function useConfirmRecoveryCodeMutation() {
    return useMutation<
        ConfirmRecoveryCodeResponse200,
        ApiError<ConfirmCodeConfirmationFailureResponse>,
        ConfirmRecoveryCodeRequestType
    >({
        mutationFn: (data) => confirmRecoveryCode(data),
    });
}

export function useVerifySessionIsValidMutation(options?: UseMutationOptions<
    VerifyRecoverySessionResponse200,
    ApiError<VerifyRecoverySessionFailureResponse>,
    VerifyRecoverySessionRequestType
>) {
    return useMutation<
        VerifyRecoverySessionResponse200,
        ApiError<VerifyRecoverySessionFailureResponse>,
        VerifyRecoverySessionRequestType
    >({
        mutationFn: (data) => verifySessionIsValid(data),
        ...options,
    });
}