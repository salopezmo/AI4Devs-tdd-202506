module.exports = {
  // Preset para TypeScript
  preset: 'ts-jest',
  
  // Entorno de ejecución (Node.js para backend)
  testEnvironment: 'node',
  
  // Directorio raíz donde buscar tests
  roots: ['<rootDir>/src'],
  
  // Patrones para encontrar archivos de test
  testMatch: [
    '**/__tests__/**/*.ts',
    '**/*.(test|spec).ts'
  ],
  
  // Transformaciones de archivos
  transform: {
    '^.+\\.ts$': 'ts-jest',
  },
  
  // Extensiones de archivos que Jest reconocerá
  moduleFileExtensions: ['ts', 'js', 'json'],
  
  // Configuración de cobertura de código
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/index.ts',
    '!src/**/__tests__/**',
    '!src/**/*.spec.ts',
    '!src/**/*.test.ts'
  ],
  
  // Directorio para reportes de cobertura
  coverageDirectory: 'coverage',
  
  // Formatos de reporte de cobertura
  coverageReporters: ['text', 'lcov', 'html'],
  
  // Umbral mínimo de cobertura
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  },
  
  // Archivo de setup global (opcional)
  // setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.ts'],
  
  // Ignorar archivos node_modules excepto algunos específicos si es necesario
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
  
  // Limpiar mocks automáticamente entre tests
  clearMocks: true,
  
  // Verbose output para mejor debugging
  verbose: true
};