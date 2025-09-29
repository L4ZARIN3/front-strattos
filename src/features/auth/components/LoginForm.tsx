import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Input from '../../../shared/components/Input';
import { BaseForm } from '../../../components/forms';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../../shared/validators';
import { LoginCredentialsRequest, LoginSuccessResponse } from '../types/auth.types';
import { CreditCard, Lock, Mail, Smartphone, X } from 'lucide-react';
import { useAuthStore } from '../store/auth.store';
import { ApiError, ApiResponse } from '../../../shared/services/api';
import { useRouter, Link } from '@tanstack/react-router';
import { PendingRoutes } from '../../register/types/confirmation.type';
import { useRegisterStore } from '../../register/store/register.store';
import { useMutation } from '@tanstack/react-query';
import { loginRequest } from '../services/auth.service';

export default function LoginForm() {
  const [formError, setFormError] = useState<string | null>(null);

  const {
    setEmailAutoSendAllowed,
    setPhoneAutoSendAllowed,
    setPendingRegister,
    setEmailIsPending,
    setPhoneIsPending,
  } = useRegisterStore();

  const {
    setTokensFromData,
    setAuthenticated,
    setLoading,
    isLoading
  } = useAuthStore();

  const form = useForm<LoginCredentialsRequest>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
      otp: '',
    },
  });

  const { register, formState: { errors } } = form;
  const router = useRouter();

  const loginMutation = useMutation<
    ApiResponse<LoginSuccessResponse>,
    ApiError,
    LoginCredentialsRequest
  >({
    mutationFn: (data) => loginRequest(data),
    onSuccess: (response: ApiResponse<LoginSuccessResponse>) => {

      if (response.status === true) {
        setTokensFromData(response.data.tokens);
        setAuthenticated(true);
        if (response.data.pending_actions.length > 0) {
          setPendingRegister(response.data.pending_actions.length > 0);
          const emailSetup = response.data.pending_actions.includes('EMAIL_CONFIRMATION');
          setEmailIsPending(emailSetup);
          setEmailAutoSendAllowed(emailSetup);
          const phoneSetup = response.data.pending_actions.includes('PHONE_CONFIRMATION');
          setPhoneIsPending(phoneSetup);
          setPhoneAutoSendAllowed(phoneSetup);
          const pendingRoute = PendingRoutes[response.data.pending_actions[0] as keyof typeof PendingRoutes];
          router.navigate({ to: pendingRoute });
          return;
        }
        router.navigate({ to: '/dashboard' });
      }

    },
    onError: (error) => {
      setFormError(error.message);
    },
    onSettled: () => {
      setLoading(false);
      console.log("Sempre chamado, como se fosse um finally");
    },
  });

  const onSubmit = (data: LoginCredentialsRequest) => {
    setLoading(true);
    loginMutation.mutate(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <CreditCard className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600" />
            </div>
          </div>
          <h2 className="mt-4 sm:mt-6 text-2xl sm:text-3xl font-bold text-slate-900">
            Faça login na sua conta
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Acesse seu painel de pagamentos
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-t-blue-600">
          <BaseForm
            form={form}
            onSubmit={onSubmit}
            isLoading={isLoading}
            submitButtonText="Entrar"
            submitButtonClassName="w-full py-3 text-base font-medium shadow-md hover:shadow-lg transition-all"
            className="space-y-4 sm:space-y-6"
          >
            <div className="space-y-3 sm:space-y-4">
              <Input
                {...register('email')}
                type="email"
                label="Email"
                placeholder="seu@email.com"
                error={errors.email?.message}
                icon={<Mail className="h-4 w-4" />}
              />

              <Input
                {...register('password')}
                type="password"
                label="Senha"
                placeholder="••••••••"
                error={errors.password?.message}
                icon={<Lock className="h-4 w-4" />}
              />

              <Input
                {...register('otp')}
                type="text"
                label="Código OTP (opcional)"
                placeholder="123456"
                error={errors.otp?.message}
                maxLength={6}
                hint="Digite o código de 6 dígitos do seu aplicativo autenticador"
                icon={<Smartphone className="h-4 w-4" />}
              />

              {formError && (
                <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md flex items-center justify-center gap-2">
                  <div className="rounded-full bg-red-600 p-1 flex items-center justify-center">
                    <X className="h-3 w-3 text-white" />
                  </div>
                  {formError}
                </div>
              )}
            </div>
          </BaseForm>

          {/* Footer Links */}
          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-slate-600">
              Não tem uma conta?{' '}
              <Link
                to="/register"
                className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
              >
                Registre-se
              </Link>
            </p>
            <p className="text-sm text-slate-600">
              Esqueceu sua senha?{' '}
              <Link
                to="/password-reset"
                className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
              >
                Recuperar senha
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
