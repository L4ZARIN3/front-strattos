import { useState, useEffect } from 'react';
import Card from '../../shared/components/Card';
import Button from '../../shared/components/Button';
import Input from '../../shared/components/Input';
import Modal from '../../shared/components/Modal';
import { useIntegrationStore } from '../../shared/store/integrationStore';
import { WEBHOOK_EVENTS, TOKEN_PERMISSIONS } from '../../shared/constants';
import { 
  Eye, 
  EyeOff, 
  Copy, 
  RefreshCw, 
  Settings,
  Shield,
  Trash2,
  Plus,
  ArrowLeft
} from 'lucide-react';

export default function AppDetailsPage() {
  const { appId } = useParams<{ appId: string }>();
  const navigate = useNavigate();
  const {
    applications,
    selectedApp,
    isLoading,
    selectApplication,
    regenerateKeys,
    updatePermissions,
    updateWebhook,
    updateWhitelist,
  } = useIntegrationStore();

  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});
  const [showPublicKeys, setShowPublicKeys] = useState<Record<string, boolean>>({});
  const [activeAction, setActiveAction] = useState<'keys' | 'webhook' | 'whitelist' | 'permissions' | null>(null);
  const [otpInput, setOtpInput] = useState('');
  const [webhookData, setWebhookData] = useState({ url: '', events: [] as string[] });
  const [permissionsData, setPermissionsData] = useState<string[]>([]);
  const [whitelistData, setWhitelistData] = useState<string[]>([]);
  const [newIp, setNewIp] = useState('');

  useEffect(() => {
    if (appId) {
      const app = applications.find(a => a.id === appId);
      if (app) {
        selectApplication(app);
      } else {
        navigate('/settings/integration');
      }
    }
  }, [appId, applications, selectApplication, navigate]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const toggleSecretVisibility = (appId: string) => {
    setShowSecrets(prev => ({
      ...prev,
      [appId]: !prev[appId]
    }));
  };

  const togglePublicKeyVisibility = (appId: string) => {
    setShowPublicKeys(prev => ({
      ...prev,
      [appId]: !prev[appId]
    }));
  };

  const handleRegenerateKeys = async () => {
    if (!selectedApp || !otpInput) return;
    
    try {
      await regenerateKeys(selectedApp.id, otpInput);
      setActiveAction(null);
      setOtpInput('');
    } catch (error) {
      console.error('Erro ao regenerar chaves:', error);
    }
  };

  const handleUpdateWebhook = async () => {
    if (!selectedApp || !otpInput) return;
    
    try {
      await updateWebhook(selectedApp.id, webhookData.url, webhookData.events, otpInput);
      setActiveAction(null);
      setOtpInput('');
    } catch (error) {
      console.error('Erro ao atualizar webhook:', error);
    }
  };

  const handleUpdateWhitelist = async () => {
    if (!selectedApp || !otpInput) return;
    
    try {
      await updateWhitelist(selectedApp.id, whitelistData, otpInput);
      setActiveAction(null);
      setOtpInput('');
    } catch (error) {
      console.error('Erro ao atualizar whitelist:', error);
    }
  };

  const handleUpdatePermissions = async () => {
    if (!selectedApp || !otpInput) return;
    
    try {
      await updatePermissions(selectedApp.id, permissionsData, otpInput);
      setActiveAction(null);
      setOtpInput('');
    } catch (error) {
      console.error('Erro ao atualizar permissões:', error);
    }
  };

  const addIpToWhitelist = () => {
    if (newIp && !whitelistData.includes(newIp)) {
      setWhitelistData([...whitelistData, newIp]);
      setNewIp('');
    }
  };

  const removeIpFromWhitelist = (ip: string) => {
    setWhitelistData(whitelistData.filter(i => i !== ip));
  };

  if (!selectedApp) {
    return (
      <>
        <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
          <div className="text-center py-12">
            <p className="text-slate-600">Aplicação não encontrada</p>
            <Button 
              onClick={() => navigate('/settings/integration')}
              className="mt-4"
            >
              Voltar para Integrações
            </Button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/settings/integration')}
              className="flex items-center"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{selectedApp.name}</h1>
              <p className="text-sm sm:text-base text-slate-600">
                Criado em {new Date(selectedApp.createdAt).toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>
          
          <div className={`w-3 h-3 rounded-full ${selectedApp.isActive ? 'bg-green-500' : 'bg-red-500'}`} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* API Keys */}
          <Card title="Chaves de API" subtitle="Gerencie suas credenciais de acesso">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Chave Pública
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <Input
                      value={showPublicKeys[selectedApp.id] ? selectedApp.publicKey : '••••••••••••••••••••••••••••••••'}
                      readOnly
                      className="font-mono text-xs w-full"
                      noWrapper
                    />
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => togglePublicKeyVisibility(selectedApp.id)}
                    >
                      {showPublicKeys[selectedApp.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(selectedApp.publicKey)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Chave Secreta
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <Input
                      value={showSecrets[selectedApp.id] ? selectedApp.secretKey : '••••••••••••••••••••••••••••••••'}
                      readOnly
                      className="font-mono text-xs w-full"
                      noWrapper
                    />
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleSecretVisibility(selectedApp.id)}
                    >
                      {showSecrets[selectedApp.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(selectedApp.secretKey)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Permissões do Token
                </label>
                <div className="space-y-2">
                  {selectedApp.tokenPermissions.map((permission) => (
                    <span
                      key={permission}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 mr-2 mb-2 font-mono"
                    >
                      {permission}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3">
                <Button
                  onClick={() => {
                    setActiveAction('keys');
                    setOtpInput('');
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Regenerar Chaves
                </Button>
                <Button
                  onClick={() => {
                    setActiveAction('permissions');
                    setPermissionsData([...selectedApp.tokenPermissions]);
                    setOtpInput('');
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  <Shield className="h-4 w-4 mr-2" />
                  Gerenciar Permissões
                </Button>
              </div>
            </div>
          </Card>

          {/* Webhook Configuration */}
          <Card title="Configuração de Webhook" subtitle="Configure as notificações automáticas">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  URL do Webhook
                </label>
                <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded border">
                  {selectedApp.webhookUrl}
                </p>
              </div>

              {/* Espaçador para alinhar com o card de API Keys */}
              <div className="h-[52px]"></div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Eventos Ativos
                </label>
                <div className="space-y-2">
                  {selectedApp.webhookEvents.map((event) => (
                    <span
                      key={event}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mr-2 mb-2"
                    >
                      {event.replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                 onClick={() => {
                   setActiveAction('webhook');
                   setWebhookData({
                     url: selectedApp.webhookUrl,
                     events: selectedApp.webhookEvents
                   });
                   setOtpInput('');
                 }}
                 variant="outline"
                 className="w-full"
               >
                 <Settings className="h-4 w-4 mr-2" />
                 Modificar Webhook
               </Button>
            </div>
          </Card>

          {/* IP Whitelist */}
          <Card title="Lista de IPs Permitidos" subtitle="Controle quais IPs podem acessar sua API" className="lg:col-span-2">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  IPs Autorizados
                </label>
                <div className="space-y-2">
                  {selectedApp.whitelistedIps.length > 0 ? (
                    selectedApp.whitelistedIps.map((ip, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded border">
                        <code className="text-sm font-mono">{ip}</code>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500 italic">Nenhum IP configurado</p>
                  )}
                </div>
              </div>

              <Button
                onClick={() => {
                  setActiveAction('whitelist');
                  setWhitelistData([...selectedApp.whitelistedIps]);
                  setOtpInput('');
                }}
                variant="outline"
                className="w-full"
              >
                <Shield className="h-4 w-4 mr-2" />
                Gerenciar Lista de IPs
              </Button>
            </div>
          </Card>
        </div>

        {/* Modals */}
        <Modal
          isOpen={activeAction === 'keys'}
          onClose={() => {
            setActiveAction(null);
            setOtpInput('');
          }}
          title="Regenerar Chaves de API"
          subtitle="Confirme com OTP para regenerar as chaves"
          size="md"
        >
          <div className="space-y-4">
            <Input
              type="text"
              label="Código OTP"
              placeholder="123456"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              maxLength={6}
            />
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Atenção:</strong> Ao regenerar as chaves, as antigas deixarão de funcionar imediatamente.
                Certifique-se de atualizar suas integrações com as novas chaves.
              </p>
            </div>
            <div className="flex space-x-3">
              <Button
                onClick={handleRegenerateKeys}
                isLoading={isLoading}
                disabled={otpInput.length !== 6}
                className="flex-1"
              >
                Confirmar Regeneração
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveAction(null);
                  setOtpInput('');
                }}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={activeAction === 'webhook'}
          onClose={() => {
            setActiveAction(null);
            setOtpInput('');
          }}
          title="Modificar Webhook"
          subtitle="Atualize a URL e eventos do webhook"
          size="lg"
        >
          <div className="space-y-4">
            <Input
              type="url"
              label="Nova URL do Webhook"
              value={webhookData.url}
              onChange={(e) => setWebhookData({ ...webhookData, url: e.target.value })}
              placeholder="https://meusite.com/webhook"
            />
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Eventos do Webhook
              </label>
              <div className="grid grid-cols-2 gap-2">
                {WEBHOOK_EVENTS.map((event) => (
                  <label key={event} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={webhookData.events.includes(event)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setWebhookData({
                            ...webhookData,
                            events: [...webhookData.events, event]
                          });
                        } else {
                          setWebhookData({
                            ...webhookData,
                            events: webhookData.events.filter(ev => ev !== event)
                          });
                        }
                      }}
                      className="rounded border-slate-300"
                    />
                    <span className="text-sm text-slate-600">
                      {event.replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <Input
              type="text"
              label="Código OTP"
              placeholder="123456"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              maxLength={6}
            />

            <div className="flex space-x-3">
              <Button
                onClick={handleUpdateWebhook}
                isLoading={isLoading}
                disabled={otpInput.length !== 6 || !webhookData.url || webhookData.events.length === 0}
                className="flex-1"
              >
                Confirmar Alteração
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveAction(null);
                  setOtpInput('');
                }}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={activeAction === 'permissions'}
          onClose={() => {
            setActiveAction(null);
            setOtpInput('');
            setPermissionsData([]);
          }}
          title="Gerenciar Permissões do Token"
          subtitle="Selecione as permissões que o token deve ter"
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Permissões Disponíveis
              </label>
              <div className="grid grid-cols-2 gap-2">
                {TOKEN_PERMISSIONS.map((permission) => (
                  <label key={permission} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={permissionsData.includes(permission)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setPermissionsData([...permissionsData, permission]);
                        } else {
                          setPermissionsData(permissionsData.filter(p => p !== permission));
                        }
                      }}
                      className="rounded border-slate-300"
                    />
                    <span className="text-sm text-slate-600 font-mono">
                      {permission}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <Input
              type="text"
              label="Código OTP"
              placeholder="123456"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              maxLength={6}
            />

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Atenção:</strong> Alterar as permissões do token pode afetar o funcionamento das suas integrações.
                Certifique-se de que as novas permissões atendem às necessidades da sua aplicação.
              </p>
            </div>

            <div className="flex space-x-3">
              <Button
                onClick={handleUpdatePermissions}
                isLoading={isLoading}
                disabled={otpInput.length !== 6 || permissionsData.length === 0}
                className="flex-1"
              >
                Confirmar Alteração
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveAction(null);
                  setOtpInput('');
                  setPermissionsData([]);
                }}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </Modal>

        <Modal
          isOpen={activeAction === 'whitelist'}
          onClose={() => {
            setActiveAction(null);
            setOtpInput('');
            setWhitelistData([]);
            setNewIp('');
          }}
          title="Gerenciar Lista de IPs"
          subtitle="Adicione ou remova IPs autorizados"
          size="lg"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Adicionar Novo IP
              </label>
              <div className="flex space-x-2">
                <Input
                  type="text"
                  placeholder="192.168.1.1"
                  value={newIp}
                  onChange={(e) => setNewIp(e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={addIpToWhitelist}
                  variant="outline"
                  disabled={!newIp}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                IPs Configurados
              </label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {whitelistData.map((ip, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded border">
                    <code className="text-sm font-mono">{ip}</code>
                    <Button
                      onClick={() => removeIpFromWhitelist(ip)}
                      variant="ghost"
                      size="sm"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ))}
                {whitelistData.length === 0 && (
                  <p className="text-sm text-slate-500 italic">Nenhum IP configurado</p>
                )}
              </div>
            </div>

            <Input
              type="text"
              label="Código OTP"
              placeholder="123456"
              value={otpInput}
              onChange={(e) => setOtpInput(e.target.value)}
              maxLength={6}
            />

            <div className="flex space-x-3">
              <Button
                onClick={handleUpdateWhitelist}
                isLoading={isLoading}
                disabled={otpInput.length !== 6}
                className="flex-1"
              >
                Confirmar Alteração
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setActiveAction(null);
                  setOtpInput('');
                  setWhitelistData([]);
                  setNewIp('');
                }}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
}