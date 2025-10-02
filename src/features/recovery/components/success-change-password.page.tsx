import { useNavigate } from '@tanstack/react-router';
import Button from '../../../shared/components/Button';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessChangePasswordScreen() {
    const navigate = useNavigate();

    return (
        <div className="text-center space-y-6">
            <div className="flex justify-center">
                <div className="bg-green-100 p-4 rounded-full">
                    <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">Senha redefinida!</h3>
                <p className="text-sm text-slate-600">
                    Sua senha foi redefinida com sucesso! Agora você pode fazer login com sua nova senha.
                </p>
            </div>

            <Button
                onClick={() => navigate({ to: '/login' })}
                className="w-full"
            >
                Ir para a página de login
            </Button>
        </div>
    );
};