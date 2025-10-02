import { useEffect, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Phone, ArrowLeft, RefreshCw } from 'lucide-react';
import { CodeInput } from '../../../components/ui';
import { BaseForm } from '../../../components/forms';
import { useRegisterStore } from '../store/register.store';
import { useRouter } from '@tanstack/react-router';
import { CodeRequest, ConfirmCodeConfirmationResponse200, ConfirmCodeConfirmationResponse400, ConfirmCodeConfirmationResponse410, ConfirmCodeFailureResponse } from '../types/confirmation.type';
import { ApiGenericResponse422 } from '../../../shared/types/api.types';
import { ApiError } from '../../../shared/services/api';
import { useConfirmPhoneConfirmationCodeMutation, useSendConfirmationCodeToPhoneMutation } from '../mutators/register.mutation';
import { handleFormErrors } from '../../../shared/utils';
import { usePhoneCooldown } from '../hooks/phone.cooldown.hook';
import { SendPhoneConfirmationResponse200, SendPhoneConfirmationResponse429 } from '../types/phone.confirmation.type';


export default function PhoneConfirmationPage() {
  const router = useRouter();
  const cooldown = usePhoneCooldown();
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { setPhoneResendCooldown, consumePhoneAutoSend, setPendingRegister, setLoading, setPhoneIsPending, phoneAutoSendAllowed, isLoading } = useRegisterStore();

  const didAutoSend = useRef(false);

  const form = useForm<CodeRequest>({
    defaultValues: {
      code: '',
    },
  });

  const { control, watch } = form;
  const codeValue = watch("code");

  useEffect(() => {
    if (cooldown > 0) {
      setIsResending(false);
    }
  }, [cooldown]);

  const confirmPhoneConfirmationCodeMutation = useConfirmPhoneConfirmationCodeMutation();

  const handleFormSubmit = async (data: CodeRequest) => {
    setLoading(true);
    confirmPhoneConfirmationCodeMutation.mutate(data, {
      onSuccess: (response: ConfirmCodeConfirmationResponse200) => {
        if (response.status == true) {
          setPhoneIsPending(false);
          setPendingRegister(false);
          router.navigate({ to: '/dashboard' });
        }
      },
      onError: (err: ApiError<ConfirmCodeFailureResponse>) => {

        switch (err.code) {
          case 400: {
            const payload = err.payload as ConfirmCodeConfirmationResponse400;
            setError(payload.message);
            break;
          }

          case 410: {
            const payload = err.payload as ConfirmCodeConfirmationResponse410;
            setError(payload.message);
            break;
          }

          case 422: {
            const payload = err.payload as ApiGenericResponse422<CodeRequest>;
            handleFormErrors(payload.errors, form.setError);
            break;
          }

          default:
            setError("Erro inesperado");
            break;
        }

      },
      onSettled: () => {
        setLoading(false);
        console.log("Sempre chamado, como se fosse um finally");
      },
    });

  }


  const { mutate: sendConfirmationCodeToPhoneMutation } = useSendConfirmationCodeToPhoneMutation({
    onMutate: async () => {
      setIsResending(true); // request começou
    },
    onSuccess: (response: SendPhoneConfirmationResponse200) => {
      setPhoneResendCooldown(response.data.seconds_to_resend);
    },
    onError: (err: ApiError<SendPhoneConfirmationResponse429>) => {
      switch (err.code) {
        case 429:
          setPhoneResendCooldown(err.payload!.data.seconds_to_resend);
          break;
        default:
          setError("Erro inesperado");
          break;
      }
    },
    onSettled: () => {
      console.log("FINALX");
    },
  });

  useEffect(() => {
    if (didAutoSend.current) return;
    didAutoSend.current = true;

    if (phoneAutoSendAllowed) {
      sendConfirmationCodeToPhoneMutation();
      consumePhoneAutoSend();
    }
  }, [phoneAutoSendAllowed, consumePhoneAutoSend, sendConfirmationCodeToPhoneMutation]);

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
              Enviamos um sms com umcódigo de 6 dígitos para seu Telefone.
              Digite o código abaixo para continuar.
            </p>
          </div>
          <BaseForm
            form={form}
            onSubmit={handleFormSubmit}
            isLoading={isLoading}
            error={error || undefined}
            submitButtonText="Confirmar Telefone"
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
                    value={field.value ?? ''}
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
              onClick={() => sendConfirmationCodeToPhoneMutation()}
              disabled={isResending || cooldown > 0}
              className="text-sm text-blue-600 hover:text-blue-500 transition-colors 
             disabled:text-slate-400 disabled:cursor-not-allowed 
             flex items-center justify-center gap-2 mx-auto"
            >
              {isResending ? (
                <>
                  <RefreshCw className="animate-spin h-4 w-4" />
                  Enviando código...
                </>
              ) : cooldown > 0 ? (
                <>
                  <RefreshCw className="animate-spin h-4 w-4" />
                  {`Reenviar em ${cooldown}s`}
                </>
              ) : (
                <>
                  <Phone className="h-4 w-4" />
                  Reenviar código
                </>
              )}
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
}