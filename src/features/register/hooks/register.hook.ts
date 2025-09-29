import { useMutation } from "@tanstack/react-query";
import { EmailChangeRequest, RegisterSuccessResponse, RegisterUserRequest, SendEmailConfirmationSuccessResponse } from "../types/register.type";
import { changeEmailConfirmation, registerRequest, sendEmailConfirmation, verifyEmailConfirmation } from "../services/register.service";
import { ApiGenericResponse422, ApiSuccessResponse } from "../../../shared/types/api.types";
import { ApiError } from "../../../shared/services/api";
import { CodeRequest } from "../types/confirmation.type";

export function useRegisterMutation() {
    return useMutation<
        ApiSuccessResponse<RegisterSuccessResponse>,
        ApiError<ApiGenericResponse422<RegisterSuccessResponse>>,
        RegisterUserRequest
    >({
        mutationFn: (data) => registerRequest(data),
    });
}

export function useSendEmailConfirmation() {
  return useMutation<
    ApiSuccessResponse<SendEmailConfirmationSuccessResponse>,
    ApiError<ApiGenericResponse422<unknown>>
  >({
    mutationFn: sendEmailConfirmation
  });
}

export function useVerifyEmailConfirmationMutation() {
    return useMutation<
        ApiSuccessResponse<unknown>,
        ApiError<ApiGenericResponse422<CodeRequest>>,
        CodeRequest
    >({
        mutationFn: (data) => verifyEmailConfirmation(data),
    });
}

export function useEmailChangeMutation() {
    return useMutation<
        ApiSuccessResponse<unknown>,
        ApiError<ApiGenericResponse422<unknown>>,
        EmailChangeRequest
    >({
        mutationFn: (data) => changeEmailConfirmation(data),
    });
}