import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Phone, RefreshCw, ArrowLeft } from 'lucide-react';
import { CodeInput } from '../../../components/ui';
import { BaseForm } from '../../../components/forms';
import { useRegisterStore } from '../store/register.store';
import { sendPhoneConfirmation, verifyPhoneConfirmation } from '../services/register.service';
import { useRouter } from '@tanstack/react-router';
import { safeApiCall } from '../../../shared/services/safeApiCall';
import { Code } from '../types/confirmation.type';
import { usePhoneCooldown } from '../hooks/phone.cooldown.hook';

const PhoneConfirmationForm: React.FC = React.memo(() => {
  const router = useRouter();
  const cooldown = usePhoneCooldown();
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setPhoneResendCooldown, consumePhoneAutoSend, setLoading, setPhoneIsPending, setPendingRegister, phoneAutoSendAllowed, isLoading } = useRegisterStore();

  const didAutoSend = useRef(false);

  const form = useForm<Code>({
    defaultValues: {
      code: '',
    },
  });

  const { control, watch } = form;
  const codeValue = watch("code");

  useEffect(() => {
    if (cooldown <= 0) {
      setIsResending(false);
    }
  }, [cooldown]);

  const handleFormSubmit = async (data: Code) => {

    try {
      setError(null);
      setLoading(true);
      const { success, response, error, httpCode, errorMessage } = await safeApiCall(() => verifyPhoneConfirmation(data.code));

      if (success) {
        setPhoneIsPending(false);
        setPendingRegister(false);
        router.navigate({ to: '/dashboard' });
      }

      if (error && httpCode === 422) {
        setError(response?.errors?.code.join('\n') ?? 'Código inválido');
      }

      if (error) {
        setError(errorMessage ?? 'Erro inesperado');
      }

    } catch (err: any) {
      console.log('Erro desconhecido, aguarde e tente novamente', err);
    } finally {
      setLoading(false);
    }
  };

  const handleResendPhone = useCallback(async () => {
    try {
      setIsResending(true);
      const { success, response, error, errorMessage, httpCode } = await safeApiCall(() => sendPhoneConfirmation());

      if (success) {
        setPhoneResendCooldown(response?.data?.seconds_to_resend ?? 0);
      }

      if (error && httpCode === 429) {
        setPhoneResendCooldown(response?.data?.seconds_to_resend ?? 0);
        setError(errorMessage ?? 'Erro inesperado');
      }

      if (error) {
        setError('Erro desconhecido, aguarde e tente novamente.');
      }
    } catch (err) {
      setIsResending(false);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Erro ao reenviar email');
      }
    }
  }, [setPhoneResendCooldown]);

  useEffect(() => {
    if (didAutoSend.current) return;
    didAutoSend.current = true;

    if (phoneAutoSendAllowed) {
      handleResendPhone();
      consumePhoneAutoSend();
    }
  }, [phoneAutoSendAllowed, handleResendPhone, consumePhoneAutoSend]);

  const handleBackToRegister = () => {
    router.navigate({ to: '/register' });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-slate-100 py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-lg border-t-4 border-t-blue-600 p-6 sm:p-8 space-y-6 sm:space-y-8">
          <div className="text-center">
            <div className="flex justify-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <Phone className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h2 className="mt-4 sm:mt-6 text-2xl sm:text-3xl font-bold text-slate-900">
              Confirme seu Telefone
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Enviamos um código de 6 dígitos para seu telefone.
              Digite o código abaixo para continuar.
            </p>
          </div>
          <BaseForm
            form={form}
            onSubmit={handleFormSubmit}
            isLoading={isLoading}
            error={error || undefined}
            submitButtonText="Confirmar Email"
            submitButtonDisabled={(!codeValue || codeValue.length !== 6)}
            submitButtonClassName="w-full py-3 text-base font-medium shadow-md hover:shadow-lg transition-all"
          >
            <div className="space-y-2 sm:space-y-3 text-center">
              <label className="block text-sm font-medium text-slate-700">
                Código de Confirmação
              </label>
              <Controller
                control={control}
                name="code"
                rules={{ required: true, minLength: 6, maxLength: 6 }}
                render={({ field }) => (
                  <CodeInput
                    length={6}
                    value={field.value}
                    onChange={field.onChange}
                    disabled={isLoading}
                  />
                )}
              />
            </div>
          </BaseForm>

          <div className="text-center space-y-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={handleResendPhone}
              disabled={cooldown > 0 || isResending}
              className="text-sm text-blue-600 hover:text-blue-500 transition-colors disabled:text-slate-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 mx-auto"
            >
              {cooldown <= 0 ? (
                <Phone className="h-4 w-4" />
              ) : (
                <RefreshCw
                  className={`${(isResending || cooldown > 0) ? 'animate-spin' : ''} h-4 w-4`}
                />
              )}

              {cooldown > 0
                ? `Reenviar em ${cooldown}s`
                : isResending
                  ? 'Reenviando...'
                  : 'Reenviar código via SMS'}
            </button>

            <div className="text-xs text-slate-500">
              <p>Dados errados? Você está no processo de cadastro.</p>
              <div className="mt-1 flex items-center justify-center gap-3">
                <button
                  type="button"
                  className="text-blue-600 hover:underline"
                  onClick={() => router.navigate({ to: '/register/phone-change' })}
                >
                  Alterar Telefone
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleBackToRegister}
              className="text-sm text-slate-600 hover:text-slate-500 transition-colors flex items-center justify-center gap-2 mx-auto"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar ao Início
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default PhoneConfirmationForm;
