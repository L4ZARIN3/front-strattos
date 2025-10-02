import { z } from 'zod';
import { useCallback, useState } from 'react';
import { Phone, ArrowLeft, ArrowRight } from 'lucide-react';
import { BaseForm } from '../../../components/forms';
import Input from '../../../shared/components/Input';
import { useNavigate } from '@tanstack/react-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '../../../shared/components/Button';
import { PhoneRecoveryRequestType } from '../types/recovery.type';
import { useRecoveryByPhoneMutation } from '../mutators/recovery.mutation';
import SuccessSendCodeRecoveryScreen from '../components/success-send-code-recovery.page';
import { phoneRule } from '../../../shared/rules/phone.rule';
import maskPhone from '../../../shared/masks/phone.mask';

const PhoneFormSchema = z.object({
  phone_number: phoneRule,
});

type PhoneFormData = z.infer<typeof PhoneFormSchema>;

export default function PhonePasswordResetPage() {

  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<PhoneFormData>({
    resolver: zodResolver(PhoneFormSchema),
    defaultValues: {
      phone_number: "",
    },
    mode: "onChange",
    reValidateMode: "onChange",
  });

  const { control, formState: { errors } } = form;

  const prepareFormData = (data: PhoneFormData): PhoneRecoveryRequestType => ({
    ...data,
    phone_number: '+55' + data.phone_number.replace(/\D/g, ""),
  });

  const recoveryByPhoneMutation = useRecoveryByPhoneMutation();

  const handleFormSubmit = useCallback(async (data: PhoneFormData) => {
    const formData = prepareFormData(data);
    recoveryByPhoneMutation.mutate(formData, {
      onSuccess: () => {
        setShowSuccess(true);
      },
      onError: () => {
        setShowSuccess(true);
      }
    });
  }, [recoveryByPhoneMutation]);

  if (showSuccess) {
    return <SuccessSendCodeRecoveryScreen data="phone" />;
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="bg-blue-100 p-3 rounded-full">
            <Phone className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recuperação por Telefone</h2>
          <p className="text-sm text-slate-600 mt-2">
            Digite seu telefone para receber um código de recuperação
          </p>
        </div>
      </div>

      <BaseForm<PhoneFormData>
        form={form}
        onSubmit={handleFormSubmit}
        showSubmitButton={false}
      >
        <Controller
          control={control}
          name="phone_number"
          render={({ field }) => (
            <Input
              {...field}
              type="tel"
              label="Telefone"
              placeholder="(11) 99999-9999"
              autoComplete="tel"
              error={errors.phone_number?.message}
              addon={{ icon: <Phone className="h-5 w-5" />, text: "+55", position: "left" }}
              className="py-3"
              onChange={(e) => {
                const formattedValue = maskPhone(e.target.value);
                field.onChange(formattedValue);
              }}
            />
          )}
        />

        <Button
          type="submit"
          className="w-full mt-4"
        >
          Enviar código de recuperação
          <ArrowRight className="h-4 w-4 mr-2" />
        </Button>


        <Button
          type="button"
          variant="outline"
          onClick={() => navigate({ to: '/password-reset' })}
          className="w-full mt-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar para métodos de recuperação
        </Button>
      </BaseForm>
    </div>
  );
};