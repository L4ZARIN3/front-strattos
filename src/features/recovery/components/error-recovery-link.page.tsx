import { useNavigate } from '@tanstack/react-router';
import { AlertCircle } from 'lucide-react';
import { AlertMessage } from '../../../components/feedback';
import Button from '../../../shared/components/Button';

export default function ErrorRecoveryLinkScreen() {
    const navigate = useNavigate();

    return (
        <div className="text-center space-y-6">
            <div className="flex justify-center">
                <div className="bg-red-100 p-4 rounded-full">
                    <AlertCircle className="h-12 w-12 text-red-600" />
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">Erro na Redefinição</h3>
                <AlertMessage type="error" message={'Link de recuperação inválido ou expirado.'} />
            </div>

            <Button
                onClick={() => navigate({ to: '/password-reset' })}
                className="w-full"
            >
                Solicitar um novo link
            </Button>
        </div>
    );
};