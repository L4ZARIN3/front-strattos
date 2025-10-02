import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, ArrowLeft, ArrowRight } from 'lucide-react';
import { BaseForm } from '../../../components/forms';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import { useNavigate } from '@tanstack/react-router';
import { EmailRecoveryRequestType } from '../types/recovery.type';
import { useRecoveryByEmailMutation } from '../mutators/recovery.mutation';
import SuccessSendCodeRecoveryScreen from '../components/success-send-code-recovery.page';
import { emailRule } from '../../../shared/rules/email.rule';

const EmailFormSchema = z.object({
  email: emailRule,
});

type EmailFormData = z.infer<typeof EmailFormSchema>;

export default function EmailPasswordResetPage() {

  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<EmailFormData>({
    resolver: zodResolver(EmailFormSchema),
    defaultValues: {
      email: '',
    },
  });

  const recoveryByEmailMutation = useRecoveryByEmailMutation();
  const handleFormSubmit = useCallback(async (data: EmailRecoveryRequestType) => {

    recoveryByEmailMutation.mutate(data, {
      onSuccess: () => {
        setShowSuccess(true);
      },
      onError: () => {
        setShowSuccess(true);
      }
    });

    setShowSuccess(true);
  }, [recoveryByEmailMutation]);


  if (showSuccess) {
    return <SuccessSendCodeRecoveryScreen data="email" />;
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="bg-blue-100 p-3 rounded-full">
            <Mail className="h-8 w-8 text-blue-600" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Recuperação por Email</h2>
          <p className="text-sm text-slate-600 mt-2">
            Digite seu email para receber um código de recuperação
          </p>
        </div>
      </div>

      <BaseForm
        form={form}
        onSubmit={handleFormSubmit}
        showSubmitButton={false}
      >
        <Input
          {...form.register('email')}
          type="email"
          label="Email"
          placeholder="Digite seu email"
          error={form.formState.errors.email?.message}
          icon={<Mail className="h-5 w-5" />}
          className="py-3"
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
}