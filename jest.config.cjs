module.exports = {
  // Ambiente de teste
  testEnvironment: 'jsdom',

  // Arquivos de configuração
  setupFilesAfterEnv: ['<rootDir>/src/tests/setup.ts'],

  // Padrões de arquivos de teste
  testMatch: [
    '<rootDir>/src/**/__tests__/**/*.{js,jsx,ts,tsx}',
    '<rootDir>/src/**/*.{test,spec}.{js,jsx,ts,tsx}',
  ],

  // Extensões de arquivo suportadas
  moduleFileExtensions: ['js', 'jsx', 'ts', 'tsx', 'json'],

  // Transformações
  transform: {
    '^.+\\.(ts|tsx)$': ['ts-jest', {
      tsconfig: {
        jsx: 'react-jsx',
        esModuleInterop: true,
        allowSyntheticDefaultImports: true,
      },
    }],
  },

  // Mapeamento de módulos
  moduleNameMapping: {
    // Alias para imports absolutos
    '^@/(.*)$': '<rootDir>/src/$1',
    '^@components/(.*)$': '<rootDir>/src/components/$1',
    '^@features/(.*)$': '<rootDir>/src/features/$1',
    '^@hooks/(.*)$': '<rootDir>/src/hooks/$1',
    '^@lib/(.*)$': '<rootDir>/src/lib/$1',
    '^@context/(.*)$': '<rootDir>/src/context/$1',
    '^@services/(.*)$': '<rootDir>/src/services/$1',
    '^@store/(.*)$': '<rootDir>/src/store/$1',
    '^@types/(.*)$': '<rootDir>/src/types/$1',
    '^@tests/(.*)$': '<rootDir>/src/tests/$1',

    // Mock para arquivos estáticos
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': 
      '<rootDir>/src/tests/__mocks__/fileMock.js',
  },

  // Diretórios a serem ignorados
  testPathIgnorePatterns: [
    '<rootDir>/node_modules/',
    '<rootDir>/build/',
    '<rootDir>/dist/',
  ],

  // Arquivos a serem ignorados na transformação
  transformIgnorePatterns: [
    'node_modules/(?!(react-router|react-router-dom|@testing-library)/)',
  ],

  // Coleta de cobertura
  collectCoverage: false,
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/index.tsx',
    '!src/main.tsx',
    '!src/tests/**',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/**/*.test.{js,jsx,ts,tsx}',
    '!src/**/*.spec.{js,jsx,ts,tsx}',
  ],

  // Thresholds de cobertura
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70,
    },
  },

  // Relatórios de cobertura
  coverageReporters: ['text', 'lcov', 'html'],

  // Diretório de saída da cobertura
  coverageDirectory: 'coverage',

  // Configurações do ambiente de teste
  testEnvironmentOptions: {
    url: 'http://localhost:3000',
  },

  // Timeout para testes
  testTimeout: 10000,

  // Configurações de cache
  clearMocks: true,
  restoreMocks: true,

  // Configurações de verbose
  verbose: true,

  // Configurações para execução em paralelo
  maxWorkers: '50%',

  // Configurações para bail (parar na primeira falha)
  bail: false,

  // Configurações para silent mode
  silent: false,

  // Configurações para detectar arquivos abertos
  detectOpenHandles: true,

  // Configurações para detectar leaks de memória
  detectLeaks: false,

  // Configurações para forçar saída
  forceExit: false,

  // Configurações para logs
  errorOnDeprecated: true,
};