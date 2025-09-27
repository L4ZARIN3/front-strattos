import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Layout from '../../shared/components/DashboardLayout';
import Card from '../../shared/components/Card';
import Button from '../../shared/components/Button';
import Input from '../../shared/components/Input';
import { useIntegrationStore } from '../../shared/store/integrationStore';
import { appCreationSchema } from '../../shared/validators';
import { WEBHOOK_EVENTS, TOKEN_PERMISSIONS } from '../../shared/constants';
import { z } from 'zod';
import { Plus, Settings } from 'lucide-react';

type AppCreationData = z.infer<typeof appCreationSchema>;

export default function IntegrationSettingsPage() {
  const navigate = useNavigate();
  const {
    applications,
    isLoading,
    fetchApplications,
    createApplication,
  } = useIntegrationStore();

  const [showCreateForm, setShowCreateForm] = useState(false);

  const createForm = useForm<AppCreationData>({
    resolver: zodResolver(appCreationSchema),
  });

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleCreateApp = async (data: AppCreationData) => {
    try {
      await createApplication(data);
      setShowCreateForm(false);
      createForm.reset();
    } catch (error) {
      console.error('Erro ao criar aplicação:', error);
    }
  };

  const handleAppClick = (appId: string) => {
    navigate(`/app-details/${appId}`);
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Configurações de Integração</h1>
            <p className="text-sm sm:text-base text-slate-600">Gerencie suas aplicações e chaves de API</p>
          </div>
          
          <Button
            onClick={() => setShowCreateForm(true)}
            className="flex items-center justify-center w-full sm:w-auto"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nova Aplicação
          </Button>
        </div>

        {/* Create App Form */}
        {showCreateForm && (
          <Card title="Criar Nova Aplicação" subtitle="Configure sua nova integração">
            <form onSubmit={createForm.handleSubmit(handleCreateApp)} className="space-y-4">
              <Input
                {...createForm.register('name')}
                label="Nome da Aplicação"
                placeholder="minha-loja-online"
                error={createForm.formState.errors.name?.message}
                hint="Use apenas letras, números, _ e -"
              />
              <Input
                {...createForm.register('webhookUrl')}
                type="url"
                label="URL do Webhook"
                placeholder="https://meusite.com/webhook"
                error={createForm.formState.errors.webhookUrl?.message}
              />
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Eventos do Webhook
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {WEBHOOK_EVENTS.map((event) => (
                    <label key={event} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        {...createForm.register('webhookEvents')}
                        value={event}
                        className="rounded border-slate-300"
                      />
                      <span className="text-sm text-slate-600">
                        {event.replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </span>
                    </label>
                  ))}
                </div>
                {createForm.formState.errors.webhookEvents && (
                  <p className="text-xs text-red-600 mt-1">
                    {createForm.formState.errors.webhookEvents.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Permissões do Token
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {TOKEN_PERMISSIONS.map((permission) => (
                    <label key={permission} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        {...createForm.register('tokenPermissions')}
                        value={permission}
                        className="rounded border-slate-300"
                      />
                      <span className="text-sm text-slate-600 font-mono">
                        {permission}
                      </span>
                    </label>
                  ))}
                </div>
                {createForm.formState.errors.tokenPermissions && (
                  <p className="text-xs text-red-600 mt-1">
                    {createForm.formState.errors.tokenPermissions.message}
                  </p>
                )}
              </div>
              <div className="flex space-x-3">
                <Button
                  type="submit"
                  isLoading={isLoading}
                  className="flex-1"
                >
                  Criar Aplicação
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowCreateForm(false);
                    createForm.reset();
                  }}
                  className="flex-1"
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Applications List */}
        <Card title="Suas Aplicações" subtitle="Gerencie suas integrações existentes">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {applications.map((app) => (
              <div
                key={app.id}
                className="p-4 border rounded-lg cursor-pointer transition-all hover:border-slate-300 hover:shadow-sm"
                onClick={() => handleAppClick(app.id)}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-medium text-slate-900">{app.name}</h3>
                  <div className={`w-2 h-2 rounded-full ${app.isActive ? 'bg-green-500' : 'bg-red-500'}`} />
                </div>
                <p className="text-sm text-slate-600 mb-3">
                  Criado em {new Date(app.createdAt).toLocaleDateString('pt-BR')}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    {app.webhookEvents.length} evento(s) configurado(s)
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAppClick(app.id);
                    }}
                  >
                    <Settings className="h-4 w-4 mr-1" />
                    Configurar
                  </Button>
                </div>
              </div>
            ))}
          </div>
          
          {applications.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600 mb-4">Nenhuma aplicação criada ainda</p>
              <Button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center justify-center"
              >
                <Plus className="h-4 w-4 mr-2" />
                Criar Primeira Aplicação
              </Button>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}