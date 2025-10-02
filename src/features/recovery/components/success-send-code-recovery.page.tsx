import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Button from '../../../shared/components/Button';
import { useNavigate } from '@tanstack/react-router';

export default function SuccessSendCodeRecoveryScreen({ data: type }: { data: 'email' | 'phone' }) {
    const navigate = useNavigate();

    return (
        <div className="text-center space-y-6">
            <div className="flex justify-center">
                <div className="bg-green-100 p-4 rounded-full">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">{type === 'email' ? 'Email' : 'SMS'} enviado!</h3>
                <p className="text-sm text-slate-600">
                    Se uma conta estiver associada a este {type === 'email' ? 'Email' : 'Telefone'}, enviaremos instruções para redefinir a senha.
                </p>
            </div>

            <Button
                onClick={() => navigate({ to: '/login' })}
                className="w-full"
            >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Voltar para login
            </Button>
        </div>
    )
}