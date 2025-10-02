import { PendingAction } from "./confirmation.type";
import { ApiGenericResponse422 } from "../../../shared/types/api.types";


export interface RegisterUserRequestType {
  type: 'individual' | 'business';
  name: string;
  email: string;
  phone_number: string;
  password: string;
  password_confirmation: string;
  zipCode: string;
  document: string;
  birthdate?: string;
  company_name?: string;
  business_area?: string;
}

export interface RegisterResponse200 {
  status: true;
  messsage: string;
  flag: 'REGISTER_SUCCESS';
  data: {
    pending_actions: PendingAction[];
    tokens: {
      access_token: string;
      refresh_token: string;
      token_type: string;
      expires_in: number;
    }
  }
}


export type RegisterFailureResponse = ApiGenericResponse422<RegisterUserRequestType>;
