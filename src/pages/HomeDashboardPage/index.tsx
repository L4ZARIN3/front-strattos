import { useEffect } from 'react';
import Card from '../../shared/components/Card';
import Select from '../../shared/components/Select';
import { useDashboardStore } from '../../shared/store/dashboardStore';
// import { useSkeletonLoading } from '../../hooks';
import { DashboardHomeSkeleton } from '../../features/dashboard/components/DashboardSkeleton';

import { formatCurrency } from '../../shared/utils';
import {
  Wallet,
  Shield,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  CreditCard,
  FileText,
  Smartphone,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { useSkeletonLoading } from '../../shared/hooks/useSkeletonLoading';

export default function DashboardPage() {
  const {
    balance,
    transactions,
    metrics,
    applications,
    selectedAppId,
    fetchBalance,
    fetchTransactions,
    fetchMetrics,
    fetchApplications,
    selectApplication,
  } = useDashboardStore();

  // Estados de loading individuais para melhor UX
  const {
    loadingStates,
    setLoadingState,
    withMinimumDuration,
    createSequentialLoading
  } = useSkeletonLoading({
    balance: true,
    transactions: true,
    metrics: true,
    applications: true
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        // Carregamento com duração mínima para melhor UX
        await Promise.all([
          withMinimumDuration(fetchBalance()).then(() => setLoadingState('balance', false)),
          withMinimumDuration(fetchTransactions()).then(() => setLoadingState('transactions', false)),
          withMinimumDuration(fetchMetrics()).then(() => setLoadingState('metrics', false)),
          withMinimumDuration(fetchApplications()).then(() => setLoadingState('applications', false))
        ]);

        // Carregamento sequencial para efeito visual suave
        createSequentialLoading(['balance', 'metrics', 'transactions', 'applications'], 800, 150);
      } catch (error) {
        console.error('Erro ao carregar dados do dashboard:', error);
        // Em caso de erro, remove todos os loadings
        setLoadingState('balance', false);
        setLoadingState('transactions', false);
        setLoadingState('metrics', false);
        setLoadingState('applications', false);
      }
    };

    loadData();
  }, []);

  const balanceCards = [
    {
      title: 'Saldo Disponível',
      value: balance.available_balance,
      icon: Wallet,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Saldo Bloqueado',
      value: balance.blocked_balance,
      icon: Shield,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      title: 'Saldo em Disputa',
      value: balance.dispute_balance,
      icon: AlertTriangle,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      title: 'Saldo Total',
      value: balance.total_balance,
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
  ];

  const metricsCards = [
    { title: 'Pedidos Pagos', value: metrics.paidOrders, icon: TrendingUp },
    { title: 'Pedidos Realizados', value: metrics.totalOrders, icon: FileText },
    { title: 'Ticket Médio', value: formatCurrency(metrics.averageTicket), icon: DollarSign },
    { title: 'Total de Estornos', value: metrics.totalRefunds, icon: ArrowDown },
    { title: '% de Estornos', value: `${metrics.refundPercentage}%`, icon: ArrowUp },
  ];

  const indexCards = [
    { title: 'Cartões Recusados', value: metrics.rejectedCards },
    { title: 'Conversão Boleto', value: `${metrics.boletoConversion}%` },
    { title: 'Conversão PIX', value: `${metrics.pixConversion}%` },
    { title: 'Pré-Chargebacks', value: metrics.preChargebacks },
    { title: 'Chargebacks', value: metrics.chargebacks },
  ];

  const appOptions = [
    { value: '', label: 'Todas as aplicações' },
    ...applications.map(app => ({ value: app.id, label: app.name }))
  ];

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'pix': return Smartphone;
      case 'credit_card': return CreditCard;
      case 'boleto': return FileText;
      default: return FileText;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-50';
      case 'pending': return 'text-yellow-600 bg-yellow-50';
      case 'failed': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };

  const filteredTransactions = selectedAppId
    ? transactions.filter(t => t.applicationId === selectedAppId)
    : transactions;

  // Se todos os dados estão carregando, mostra o skeleton completo
  if (loadingStates.balance && loadingStates.transactions && loadingStates.metrics) {
    return (
        <>
         <DashboardHomeSkeleton />
        </>
      );
  }

  return (
    <>
      <div className="space-y-8">
        {/* Header with App Selector */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-sm sm:text-base text-slate-600">Visão geral dos seus pagamentos</p>
          </div>

          <div className="w-full sm:w-64">
            <Select
              value={selectedAppId || ''}
              onChange={(e) => selectApplication(e.target.value || null)}
              options={appOptions}
              label="Filtrar por aplicação"
            />
          </div>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {
            balanceCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <div className="flex items-center min-w-0">
                    <div className={`p-2 sm:p-3 rounded-lg ${card.bgColor} flex-shrink-0`}>
                      <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${card.color}`} />
                    </div>
                    <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-medium text-slate-600 truncate">{card.title}</p>
                      <p className="text-lg sm:text-2xl font-bold text-slate-900 truncate">
                        {formatCurrency(card.value)}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })
          }
        </div>

        {/* Transactions by Method */}
        <Card title="Transações por Método" subtitle="Últimas transações realizadas">

          <div className="space-y-3 sm:space-y-4">
            {filteredTransactions.map((transaction) => {
              const Icon = getTransactionIcon(transaction.type);
              return (
                <div key={transaction.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3 sm:p-4 bg-slate-50 rounded-lg gap-3 sm:gap-0">
                  <div className="flex items-center min-w-0 flex-1">
                    <div className="p-2 bg-white rounded-lg flex-shrink-0">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-slate-600" />
                    </div>
                    <div className="ml-3 sm:ml-4 min-w-0 flex-1">
                      <p className="font-medium text-slate-900 text-sm sm:text-base truncate">{transaction.description}</p>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {new Date(transaction.createdAt).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center text-right gap-2 sm:gap-1">
                    <p className="font-bold text-slate-900 text-sm sm:text-base">{formatCurrency(transaction.amount)}</p>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(transaction.status)}`}>
                      {transaction.status === 'completed' ? 'Concluído' :
                        transaction.status === 'pending' ? 'Pendente' : 'Falhou'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Metrics Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
          {
            metricsCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Card key={index}>
                  <div className="text-center">
                    <div className="flex justify-center mb-2">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 truncate">{card.title}</p>
                    <p className="text-base sm:text-xl font-bold text-slate-900 mt-1 truncate">
                      {typeof card.value === 'string' ? card.value : card.value.toLocaleString('pt-BR')}
                    </p>
                  </div>
                </Card>
              );
            })
          }

        </div>

        {/* Index Cards */}
        <Card title="Índices de Performance" subtitle="Indicadores de qualidade dos pagamentos">
          {
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
              {indexCards.map((card, index) => (
                <div key={index} className="text-center p-3 sm:p-4 bg-slate-50 rounded-lg">
                  <p className="text-xs sm:text-sm font-medium text-slate-600 truncate">{card.title}</p>
                  <p className="text-base sm:text-xl font-bold text-slate-900 mt-1 truncate">
                    {typeof card.value === 'string' ? card.value : card.value.toLocaleString('pt-BR')}
                  </p>
                </div>
              ))}
            </div>
          }
        </Card>
      </div>
    </>
  );
}