import { useMutation } from "@tanstack/react-query";
import { ApiError } from "../../../shared/services/api";
import { LoginRequestType, LoginResponse200, LoginResponse401 } from "../types/auth.types";
import { loginRequest } from "../services/auth.service";


export function useLoginMutation() {
    return useMutation<
        LoginResponse200,
        ApiError<LoginResponse401>,
        LoginRequestType
    >({
        mutationFn: (data) => loginRequest(data),
    });
}
