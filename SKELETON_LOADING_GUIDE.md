# 🎨 Guia Completo: Skeleton Loading no Estilo Facebook

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Componentes Disponíveis](#componentes-disponíveis)
3. [Hook useSkeletonLoading](#hook-useskeletonloading)
4. [Templates Pré-construídos](#templates-pré-construídos)
5. [Como Implementar](#como-implementar)
6. [Exemplos Práticos](#exemplos-práticos)
7. [Melhores Práticas](#melhores-práticas)
8. [Customização](#customização)

---

## 🎯 Visão Geral

Este sistema oferece skeleton loading no estilo Facebook com:
- ✨ **Efeito shimmer** suave e profissional
- 🎭 **Estados individuais** para cada seção
- ⏱️ **Duração mínima** configurável (1s por padrão)
- 🌊 **Transições suaves** entre skeleton e conteúdo
- 📱 **Responsividade** completa
- ♿ **Acessibilidade** integrada

---

## 🧩 Componentes Disponíveis

### Componentes Base
```tsx
import { 
  FacebookSkeleton,           // Componente base com shimmer
  FacebookSkeletonField,      // Campo de formulário
  FacebookSkeletonProfile,    // Card de perfil completo
  FacebookSkeletonSecurityCard // Card de segurança
} from '@/components/feedback';
```

### Templates Pré-construídos
```tsx
import {
  DashboardSkeleton,    // Layout completo de dashboard
  ListSkeleton,         // Lista de itens
  FormSkeleton,         // Formulários
  ContentCardSkeleton,  // Cards de conteúdo
  TableSkeleton         // Tabelas
} from '@/components/feedback';
```

---

## 🎣 Hook useSkeletonLoading

### Importação e Uso Básico
```tsx
import { useSkeletonLoading } from '@/hooks';

const { 
  loadingStates, 
  setLoadingState, 
  setMultipleLoadingStates,
  isAnyLoading,
  withMinimumDuration,
  createSequentialLoading 
} = useSkeletonLoading({
  profile: true,
  settings: true,
  security: true
});
```

### Funcionalidades do Hook

#### 1. Estados Individuais
```tsx
// Definir estado inicial
const { loadingStates, setLoadingState } = useSkeletonLoading({
  userProfile: true,
  transactions: true,
  metrics: false
});

// Atualizar estado específico
setLoadingState('userProfile', false);

// Verificar estado
if (loadingStates.userProfile) {
  return <FacebookSkeletonProfile />;
}
```

#### 2. Duração Mínima
```tsx
const fetchData = async () => {
  try {
    // Garante pelo menos 1 segundo de loading
    const userData = await withMinimumDuration(
      api.fetchUserData(), 
      1000 // duração mínima em ms
    );
    
    setLoadingState('userProfile', false);
  } catch (error) {
    setLoadingState('userProfile', false);
  }
};
```

#### 3. Carregamento Sequencial
```tsx
useEffect(() => {
  // Carrega dados em paralelo
  Promise.all([
    fetchProfile(),
    fetchSettings(),
    fetchSecurity()
  ]);

  // Remove skeletons sequencialmente para efeito visual
  createSequentialLoading(
    ['profile', 'settings', 'security'], 
    1200, // delay base
    200   // incremento entre cada
  );
}, []);
```

---

## 🏗️ Templates Pré-construídos

### 1. DashboardSkeleton
```tsx
// Para páginas de dashboard completas
if (isInitialLoading) {
  return <DashboardSkeleton />;
}
```

### 2. ListSkeleton
```tsx
// Para listas de dados
<ListSkeleton items={5} />
```

### 3. FormSkeleton
```tsx
// Para formulários
<FormSkeleton fields={6} />
```

### 4. TableSkeleton
```tsx
// Para tabelas
<TableSkeleton rows={10} columns={5} />
```

---

## 🚀 Como Implementar

### Passo 1: Configurar Estados
```tsx
import { useSkeletonLoading } from '@/hooks';

const MyPage = () => {
  const { 
    loadingStates, 
    setLoadingState, 
    withMinimumDuration 
  } = useSkeletonLoading({
    mainData: true,
    sidebarData: true,
    chartData: true
  });
```

### Passo 2: Implementar Carregamento
```tsx
  useEffect(() => {
    const loadData = async () => {
      try {
        // Carregamento com duração mínima
        await Promise.all([
          withMinimumDuration(fetchMainData())
            .then(() => setLoadingState('mainData', false)),
          withMinimumDuration(fetchSidebarData())
            .then(() => setLoadingState('sidebarData', false)),
          withMinimumDuration(fetchChartData())
            .then(() => setLoadingState('chartData', false))
        ]);
      } catch (error) {
        // Remove todos os loadings em caso de erro
        setLoadingState('mainData', false);
        setLoadingState('sidebarData', false);
        setLoadingState('chartData', false);
      }
    };

    loadData();
  }, []);
```

### Passo 3: Renderização Condicional
```tsx
  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conteúdo Principal */}
        <div className="lg:col-span-2">
          {loadingStates.mainData ? (
            <ContentCardSkeleton />
          ) : (
            <div className="content-reveal">
              {/* Seu conteúdo real */}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div>
          {loadingStates.sidebarData ? (
            <ListSkeleton items={3} />
          ) : (
            <div className="content-reveal">
              {/* Conteúdo da sidebar */}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};
```

---

## 💡 Exemplos Práticos

### Exemplo 1: Página de Perfil
```tsx
import { useSkeletonLoading } from '@/hooks';
import { FacebookSkeletonProfile, FacebookSkeletonSecurityCard } from '@/components/feedback';

const ProfilePage = () => {
  const { loadingStates, setLoadingState, withMinimumDuration } = useSkeletonLoading({
    profile: true,
    security: true
  });

  const [userData, setUserData] = useState(null);
  const [securityData, setSecurityData] = useState(null);

  useEffect(() => {
    const loadProfileData = async () => {
      try {
        const [profile, security] = await Promise.all([
          withMinimumDuration(api.fetchProfile()),
          withMinimumDuration(api.fetchSecurity())
        ]);

        setUserData(profile);
        setSecurityData(security);
        
        setLoadingState('profile', false);
        setLoadingState('security', false);
      } catch (error) {
        setLoadingState('profile', false);
        setLoadingState('security', false);
      }
    };

    loadProfileData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Seção de Perfil */}
      {loadingStates.profile ? (
        <FacebookSkeletonProfile />
      ) : (
        <ProfileCard data={userData} className="content-reveal" />
      )}

      {/* Seção de Segurança */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {loadingStates.security ? (
          <>
            <FacebookSkeletonSecurityCard />
            <FacebookSkeletonSecurityCard />
          </>
        ) : (
          <>
            <SecurityCard data={securityData.twoFactor} className="content-reveal" />
            <SecurityCard data={securityData.password} className="content-reveal" />
          </>
        )}
      </div>
    </div>
  );
};
```

### Exemplo 2: Dashboard com Métricas
```tsx
const DashboardPage = () => {
  const { loadingStates, setLoadingState, createSequentialLoading } = useSkeletonLoading({
    metrics: true,
    transactions: true,
    charts: true
  });

  useEffect(() => {
    const loadDashboardData = async () => {
      // Carrega dados em paralelo
      await Promise.all([
        fetchMetrics().then(() => setLoadingState('metrics', false)),
        fetchTransactions().then(() => setLoadingState('transactions', false)),
        fetchCharts().then(() => setLoadingState('charts', false))
      ]);

      // Efeito visual sequencial
      createSequentialLoading(['metrics', 'transactions', 'charts'], 800, 150);
    };

    loadDashboardData();
  }, []);

  // Se tudo está carregando, mostra skeleton completo
  if (loadingStates.metrics && loadingStates.transactions && loadingStates.charts) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="space-y-6">
      {/* Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {loadingStates.metrics ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg border">
              <FacebookSkeleton className="h-6 w-6 mb-2" />
              <FacebookSkeleton className="h-4 w-20 mb-1" />
              <FacebookSkeleton className="h-6 w-16" />
            </div>
          ))
        ) : (
          <MetricsCards className="content-reveal" />
        )}
      </div>

      {/* Transações */}
      {loadingStates.transactions ? (
        <ListSkeleton items={5} />
      ) : (
        <TransactionsList className="content-reveal" />
      )}
    </div>
  );
};
```

---

## 🎨 Melhores Práticas

### 1. Duração Mínima
```tsx
// ✅ Bom: Garante experiência consistente
await withMinimumDuration(fetchData(), 1000);

// ❌ Evitar: Loading muito rápido pode causar flicker
await fetchData();
```

### 2. Estados Granulares
```tsx
// ✅ Bom: Estados específicos para cada seção
const { loadingStates } = useSkeletonLoading({
  header: true,
  sidebar: true,
  content: true,
  footer: true
});

// ❌ Evitar: Estado único para toda a página
const [isLoading, setIsLoading] = useState(true);
```

### 3. Tratamento de Erros
```tsx
// ✅ Bom: Remove loading em caso de erro
try {
  const data = await fetchData();
  setLoadingState('data', false);
} catch (error) {
  setLoadingState('data', false); // Importante!
  showErrorMessage(error);
}
```

### 4. Transições Suaves
```tsx
// ✅ Bom: Usa classes CSS para transições
<div className="content-reveal">
  {/* Conteúdo real */}
</div>

// ✅ Bom: Skeleton com animação de entrada
<div className="skeleton-card-entrance">
  <FacebookSkeleton />
</div>
```

### 5. Responsividade
```tsx
// ✅ Bom: Skeleton responsivo
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {loadingStates.cards ? (
    Array.from({ length: 6 }).map((_, i) => (
      <FacebookSkeleton key={i} className="h-32" />
    ))
  ) : (
    <RealCards />
  )}
</div>
```

---

## 🎛️ Customização

### Personalizando Animações
```css
/* skeleton-transitions.css */
.custom-shimmer {
  @keyframes custom-shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(200%); }
  }
  
  animation: custom-shimmer 3s infinite;
}
```

### Criando Templates Customizados
```tsx
// CustomSkeleton.tsx
export const CustomPageSkeleton: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header customizado */}
      <div className="flex items-center space-x-4">
        <FacebookSkeleton className="h-16 w-16 rounded-full" />
        <div className="space-y-2">
          <FacebookSkeleton className="h-6 w-48" />
          <FacebookSkeleton className="h-4 w-32" />
        </div>
      </div>
      
      {/* Conteúdo customizado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FacebookSkeleton className="h-64 rounded-lg" />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <FacebookSkeleton key={i} className="h-12" />
          ))}
        </div>
      </div>
    </div>
  );
};
```

### Hook Personalizado
```tsx
// useCustomLoading.ts
export const useCustomLoading = (sections: string[]) => {
  const { loadingStates, setLoadingState, withMinimumDuration } = useSkeletonLoading(
    sections.reduce((acc, section) => ({ ...acc, [section]: true }), {})
  );

  const loadSection = useCallback(async (
    section: string, 
    fetchFn: () => Promise<any>,
    minDuration = 1000
  ) => {
    try {
      await withMinimumDuration(fetchFn(), minDuration);
      setLoadingState(section, false);
    } catch (error) {
      setLoadingState(section, false);
      throw error;
    }
  }, [setLoadingState, withMinimumDuration]);

  return { loadingStates, loadSection };
};
```

---

## 📚 Resumo de Implementação

### Checklist Rápido
- [ ] Importar `useSkeletonLoading` e componentes necessários
- [ ] Definir estados de loading para cada seção
- [ ] Implementar carregamento com `withMinimumDuration`
- [ ] Adicionar renderização condicional com skeletons
- [ ] Usar classes CSS para transições (`content-reveal`, `skeleton-card-entrance`)
- [ ] Tratar erros removendo estados de loading
- [ ] Testar responsividade em diferentes telas
- [ ] Verificar acessibilidade com leitores de tela

### Estrutura de Arquivos
```
src/
├── hooks/
│   ├── useSkeletonLoading.ts     # Hook principal
│   └── index.ts                  # Export do hook
├── components/feedback/
│   ├── SkeletonLoader.tsx        # Componentes base
│   ├── SkeletonTemplates.tsx     # Templates pré-construídos
│   └── index.ts                  # Exports
├── styles/
│   └── skeleton-transitions.css  # Animações e transições
└── pages/
    └── [YourPage]/
        └── index.tsx             # Implementação
```

---

🎉 **Pronto!** Agora você tem um sistema completo de skeleton loading no estilo Facebook, com transições suaves, estados individuais e excelente UX!