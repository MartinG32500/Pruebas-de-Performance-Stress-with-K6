import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Counter } from 'k6/metrics';

// ========================================
// 💥 TEST DE STRESS (SATURACIÓN DEL SERVIDOR)
// ========================================
// Este test aumenta progresivamente la carga hasta encontrar
// el punto donde el sistema empieza a fallar o degradarse.

// 📊 Métricas personalizadas
const errorRate = new Rate('errors');
const timeouts = new Counter('timeouts');

// ⚙️ CONFIGURACIÓN DEL TEST DE STRESS
export const options = {
  // Escenarios de saturación progresiva
  stages: [
    { duration: '30s', target: 20 },   // 1. Fase inicial: 20 usuarios
    { duration: '1m', target: 50 },    // 2. Aumento moderado: 50 usuarios
    { duration: '1m', target: 100 },   // 3. Carga alta: 100 usuarios
    { duration: '1m', target: 150 },   // 4. Sobrecarga: 150 usuarios
    { duration: '30s', target: 0 },    // 5. Descenso: Enfriamiento
  ],
  
  // 🎯 UMBRALES (Thresholds) - Más permisivos que performance
  thresholds: {
    // El 90% debe responder en menos de 2000ms
    'http_req_duration': ['p(90)<2000'],
    
    // El 95% debe responder en menos de 5000ms (5 segundos)
    'http_req_duration': ['p(95)<5000'],
    
    // Menos del 5% de requests pueden fallar
    'http_req_failed': ['rate<0.05'],
    
    // Nuestra métrica de errores debe ser menor al 10%
    'errors': ['rate<0.10'],
  },
  
  // Tags para identificar este test
  tags: {
    test_type: 'stress',
    environment: 'testing',
  },
};

// 🌐 URL BASE A PROBAR
// 👉 CAMBIA ESTA URL POR LA DE TU SISTEMA/API
const BASE_URL = 'https://test-api.k6.io';

// 🔧 FUNCIÓN PRINCIPAL - Carga intensiva
export default function () {
  // =====================================
  // TEST 1: Endpoint principal bajo carga
  // =====================================
  const params = {
    timeout: '10s', // Timeout de 10 segundos
  };
  
  let response = http.get(`${BASE_URL}/public/crocodiles/`, params);
  
  // Verificaciones bajo stress
  const checkResult = check(response, {
    '✅ Status es 200': (r) => r.status === 200,
    '✅ No hay timeout': (r) => r.status !== 0,
    '✅ Responde en menos de 5000ms': (r) => r.timings.duration < 5000,
    '⚠️  Cantidad de datos correcta': (r) => r.body.length > 0,
  });
  
  // Registrar fallos
  errorRate.add(!checkResult);
  
  if (response.status === 0) {
    timeouts.add(1);
  }
  
  // Pausa más corta para generar más presión
  sleep(0.5);
  
  // =====================================
  // TEST 2: Consulta de detalle bajo presión
  // =====================================
  const itemId = Math.floor(Math.random() * 10) + 1; // ID aleatorio 1-10
  response = http.get(`${BASE_URL}/public/crocodiles/${itemId}/`, params);
  
  check(response, {
    '✅ Detalle - Status válido': (r) => r.status === 200 || r.status === 404,
    '✅ Detalle - No timeout': (r) => r.status !== 0,
  });
  
  if (response.status === 0) {
    timeouts.add(1);
  }
  
  sleep(0.3);
  
  // =====================================
  // TEST 3: Request más pesado (simulando POST/búsqueda compleja)
  // =====================================
  response = http.get(`${BASE_URL}/public/crocodiles/?limit=100`, params);
  
  check(response, {
    '✅ Búsqueda - Responde': (r) => r.status !== 0,
    '⚠️  Búsqueda - No saturado': (r) => r.status !== 503 && r.status !== 504,
  });
  
  if (response.status === 0) {
    timeouts.add(1);
  }
  
  sleep(0.5);
}

// 📊 Función de INICIO
export function setup() {
  console.log('💥 ========================================');
  console.log('💥 INICIANDO TEST DE STRESS (SATURACIÓN)');
  console.log('💥 ========================================');
  console.log(`🎯 URL objetivo: ${BASE_URL}`);
  console.log('📊 Escenario: 0 → 150 usuarios virtuales');
  console.log('⏱️  Duración estimada: ~4 minutos');
  console.log('⚠️  ADVERTENCIA: Este test genera ALTA CARGA');
  console.log('💥 ========================================\n');
  
  // Verificar que el endpoint esté disponible antes de empezar
  const preCheck = http.get(BASE_URL);
  if (preCheck.status !== 200) {
    console.error('❌ ERROR: El servidor no responde. Verifica la URL.');
  }
}

// 📊 Función de FINALIZACIÓN
export function teardown(data) {
  console.log('\n✅ ========================================');
  console.log('✅ TEST DE STRESS COMPLETADO');
  console.log('✅ ========================================');
  console.log('📊 Analiza los resultados para identificar:');
  console.log('   • Punto de quiebre del sistema');
  console.log('   • Degradación de tiempos de respuesta');
  console.log('   • Cantidad máxima de usuarios soportados');
  console.log('📁 Reporte guardado en: results/stress-results.json');
  console.log('✅ ========================================\n');
}

// ========================================
// 🎯 QUÉ BUSCAR EN LOS RESULTADOS:
// ========================================
// 1. ¿En qué punto empiezan a aumentar los errores?
// 2. ¿Cuándo los tiempos de respuesta se disparan?
// 3. ¿Hay timeouts? ¿A partir de cuántos usuarios?
// 4. ¿El sistema se recupera después del pico de carga?
// 5. ¿Qué códigos de error aparecen? (500, 503, 504)
// ========================================

// ========================================
// 📝 NOTAS PARA PERSONALIZAR:
// ========================================
// 1. Cambia BASE_URL por tu sistema real
// 2. ⚠️ CUIDADO: Usa stages más altos solo si tienes permiso
// 3. Ajusta los timeouts según tu infraestructura
// 4. Para stress MÁS extremo, aumenta el target de stages
// 5. Reduce los sleep() para generar aún más presión
// ========================================
