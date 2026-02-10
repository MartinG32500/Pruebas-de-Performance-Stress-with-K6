import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// ========================================
// 🎯 TEST DE PERFORMANCE (TIEMPOS DE RESPUESTA)
// ========================================
// Este test simula usuarios normales accediendo al sistema
// y mide los tiempos de respuesta para asegurar que sean aceptables.

// 📊 Métricas personalizadas
const errorRate = new Rate('errors');

// ⚙️ CONFIGURACIÓN DEL TEST
export const options = {
  // Escenarios: Define cómo se comportarán los usuarios virtuales
  stages: [
    { duration: '10s', target: 5 },   // 1. Calentamiento: Llega a 5 usuarios en 10 seg
    { duration: '30s', target: 10 },  // 2. Carga normal: 10 usuarios durante 30 seg
    { duration: '10s', target: 0 },   // 3. Enfriamiento: Baja a 0 usuarios en 10 seg
  ],
  
  // 🎯 UMBRALES (Thresholds): Criterios de éxito del test
  thresholds: {
    // El 95% de las requests deben responder en menos de 500ms
    'http_req_duration': ['p(95)<500'],
    
    // El 99% de las requests deben responder en menos de 1000ms (1 segundo)
    'http_req_duration': ['p(99)<1000'],
    
    // Menos del 1% de requests pueden fallar
    'http_req_failed': ['rate<0.01'],
    
    // Nuestra métrica de errores debe ser menor al 5%
    'errors': ['rate<0.05'],
  },
  
  // Tags para identificar este test en los reportes
  tags: {
    test_type: 'performance',
    environment: 'testing',
  },
};

// 🌐 URL BASE A PROBAR
// 👉 CAMBIA ESTA URL POR LA DE TU SISTEMA/API
const BASE_URL = 'https://test-api.k6.io';

// 🔧 FUNCIÓN PRINCIPAL - Se ejecuta por cada usuario virtual
export default function () {
  // =====================================
  // TEST 1: Endpoint Principal / Home
  // =====================================
  let response = http.get(`${BASE_URL}/public/crocodiles/`);
  
  // Verificaciones (Checks)
  const checkResult = check(response, {
    '✅ Status es 200': (r) => r.status === 200,
    '✅ Responde en menos de 500ms': (r) => r.timings.duration < 500,
    '✅ Tiene contenido': (r) => r.body.length > 0,
  });
  
  // Registrar errores en métrica personalizada
  errorRate.add(!checkResult);
  
  // Tiempo de espera entre requests (simula comportamiento humano)
  sleep(1);
  
  // =====================================
  // TEST 2: Obtener detalle de un elemento
  // =====================================
  response = http.get(`${BASE_URL}/public/crocodiles/1/`);
  
  check(response, {
    '✅ Detalle - Status es 200': (r) => r.status === 200,
    '✅ Detalle - Responde rápido': (r) => r.timings.duration < 800,
    '✅ Detalle - Contiene ID': (r) => r.json('id') !== undefined,
  });
  
  sleep(1);
  
  // =====================================
  // TEST 3: Búsqueda o filtrado
  // =====================================
  response = http.get(`${BASE_URL}/public/crocodiles/?limit=5`);
  
  check(response, {
    '✅ Búsqueda - Status es 200': (r) => r.status === 200,
    '✅ Búsqueda - Responde rápido': (r) => r.timings.duration < 600,
  });
  
  sleep(2);
}

// 📊 Función que se ejecuta AL INICIO del test
export function setup() {
  console.log('🚀 ========================================');
  console.log('🚀 INICIANDO TEST DE PERFORMANCE');
  console.log('🚀 ========================================');
  console.log(`🎯 URL objetivo: ${BASE_URL}`);
  console.log('📊 Escenario: 10 usuarios virtuales');
  console.log('⏱️  Duración estimada: ~50 segundos');
  console.log('🚀 ========================================\n');
}

// 📊 Función que se ejecuta AL FINAL del test
export function teardown(data) {
  console.log('\n✅ ========================================');
  console.log('✅ TEST DE PERFORMANCE COMPLETADO');
  console.log('✅ ========================================');
  console.log('📊 Revisa los resultados arriba');
  console.log('📁 Reporte guardado en: results/performance-results.json');
  console.log('✅ ========================================\n');
}

// ========================================
// 📝 NOTAS PARA PERSONALIZAR:
// ========================================
// 1. Cambia BASE_URL por tu sistema real
// 2. Ajusta los stages[] para simular más/menos usuarios
// 3. Modifica los thresholds según tus requisitos
// 4. Agrega más requests según tus endpoints
// 5. Ajusta los sleep() para simular diferentes patrones de uso
// ========================================
