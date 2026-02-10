import http from 'k6/http';
import { check, sleep, group } from 'k6';
import { Rate } from 'k6/metrics';

// ========================================
// 🎯 EJEMPLOS ADICIONALES DE TESTS
// ========================================
// Este archivo contiene ejemplos de scenarios más avanzados
// que puedes usar como plantilla para tus propias pruebas.

const errorRate = new Rate('errors');

// 🌐 CONFIGURACIÓN
const BASE_URL = 'https://test-api.k6.io';

export const options = {
  stages: [
    { duration: '10s', target: 5 },
    { duration: '20s', target: 5 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    'http_req_duration': ['p(95)<1000'],
    'errors': ['rate<0.1'],
  },
};

// ========================================
// EJEMPLO 1: TEST CON GRUPOS ORGANIZADOS
// ========================================
export default function () {
  // Grupo para organizar requests relacionados
  group('Homepage Flow', function () {
    let response = http.get(`${BASE_URL}/`);
    check(response, {
      '✅ Homepage - Status 200': (r) => r.status === 200,
    });
    sleep(1);
  });

  group('API Browsing', function () {
    let response = http.get(`${BASE_URL}/public/crocodiles/`);
    check(response, {
      '✅ API List - Status 200': (r) => r.status === 200,
      '✅ API List - Has items': (r) => r.json().length > 0,
    });
    sleep(1);
  });
}

// ========================================
// EJEMPLO 2: FLUJO DE AUTENTICACIÓN
// ========================================
export function authenticationFlow() {
  group('Authentication Flow', function () {
    // 1. Login
    const loginPayload = JSON.stringify({
      username: 'test@test.com',
      password: 'test123',
    });

    const loginParams = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let loginResponse = http.post(
      `${BASE_URL}/auth/token/login/`,
      loginPayload,
      loginParams
    );

    const loginCheck = check(loginResponse, {
      '✅ Login - Status 200': (r) => r.status === 200,
      '✅ Login - Has token': (r) => r.json('access') !== undefined,
    });

    errorRate.add(!loginCheck);

    if (loginCheck) {
      // Extraer token
      const token = loginResponse.json('access');

      sleep(1);

      // 2. Request autenticado
      const authParams = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      };

      let authResponse = http.get(
        `${BASE_URL}/my/crocodiles/`,
        authParams
      );

      check(authResponse, {
        '✅ Authenticated - Status 200': (r) => r.status === 200,
        '✅ Authenticated - Has data': (r) => r.body.length > 0,
      });
    }

    sleep(2);
  });
}

// ========================================
// EJEMPLO 3: CREAR DATOS (POST REQUEST)
// ========================================
export function createDataExample() {
  group('Create Data Flow', function () {
    const payload = JSON.stringify({
      name: 'Test Item',
      sex: 'M',
      date_of_birth: '2020-01-01',
    });

    const params = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let response = http.post(
      `${BASE_URL}/my/crocodiles/`,
      payload,
      params
    );

    check(response, {
      '✅ Create - Status 201 or 200': (r) => r.status === 201 || r.status === 200,
      '✅ Create - Has ID': (r) => r.json('id') !== undefined,
    });

    sleep(1);
  });
}

// ========================================
// EJEMPLO 4: ACTUALIZAR DATOS (PUT/PATCH)
// ========================================
export function updateDataExample() {
  group('Update Data Flow', function () {
    const itemId = 1; // ID del item a actualizar

    const payload = JSON.stringify({
      name: 'Updated Name',
    });

    const params = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    let response = http.patch(
      `${BASE_URL}/my/crocodiles/${itemId}/`,
      payload,
      params
    );

    check(response, {
      '✅ Update - Status 200': (r) => r.status === 200,
    });

    sleep(1);
  });
}

// ========================================
// EJEMPLO 5: ELIMINAR DATOS (DELETE)
// ========================================
export function deleteDataExample() {
  group('Delete Data Flow', function () {
    const itemId = 1;

    let response = http.del(`${BASE_URL}/my/crocodiles/${itemId}/`);

    check(response, {
      '✅ Delete - Status 204 or 200': (r) => r.status === 204 || r.status === 200,
    });

    sleep(1);
  });
}

// ========================================
// EJEMPLO 6: BÚSQUEDA Y FILTRADO
// ========================================
export function searchExample() {
  group('Search and Filter', function () {
    // Búsqueda con parámetros
    const searchParams = {
      limit: 10,
      sex: 'M',
    };

    // Construir query string
    const queryString = Object.keys(searchParams)
      .map(key => `${key}=${searchParams[key]}`)
      .join('&');

    let response = http.get(
      `${BASE_URL}/public/crocodiles/?${queryString}`
    );

    check(response, {
      '✅ Search - Status 200': (r) => r.status === 200,
      '✅ Search - Has results': (r) => r.json().length > 0,
      '✅ Search - Limited results': (r) => r.json().length <= 10,
    });

    sleep(1);
  });
}

// ========================================
// EJEMPLO 7: MANEJO DE ERRORES
// ========================================
export function errorHandlingExample() {
  group('Error Handling', function () {
    // Intentar acceder a un recurso que no existe
    let response = http.get(`${BASE_URL}/public/crocodiles/999999/`);

    check(response, {
      '✅ Not Found - Status 404': (r) => r.status === 404,
    });

    // Intentar crear sin autenticación
    const payload = JSON.stringify({ name: 'Test' });
    const params = {
      headers: { 'Content-Type': 'application/json' },
    };

    response = http.post(
      `${BASE_URL}/my/crocodiles/`,
      payload,
      params
    );

    check(response, {
      '✅ Unauthorized - Status 401 or 403': (r) => 
        r.status === 401 || r.status === 403,
    });

    sleep(1);
  });
}

// ========================================
// EJEMPLO 8: VALIDACIONES AVANZADAS
// ========================================
export function advancedValidations() {
  group('Advanced Validations', function () {
    let response = http.get(`${BASE_URL}/public/crocodiles/1/`);

    check(response, {
      '✅ Status is 200': (r) => r.status === 200,
      '✅ Response time < 500ms': (r) => r.timings.duration < 500,
      '✅ Content-Type is JSON': (r) => 
        r.headers['Content-Type'].includes('application/json'),
      '✅ Has required fields': (r) => {
        const body = r.json();
        return body.id !== undefined && 
               body.name !== undefined && 
               body.sex !== undefined;
      },
      '✅ ID is number': (r) => typeof r.json('id') === 'number',
      '✅ Name is string': (r) => typeof r.json('name') === 'string',
      '✅ Sex is valid': (r) => ['M', 'F'].includes(r.json('sex')),
      '✅ Body size is reasonable': (r) => r.body.length < 10000,
    });

    sleep(1);
  });
}

// ========================================
// EJEMPLO 9: DATOS DINÁMICOS
// ========================================
export function dynamicDataExample() {
  group('Dynamic Data', function () {
    // Generar datos aleatorios
    const randomId = Math.floor(Math.random() * 10) + 1;
    const randomName = `User_${Date.now()}`;
    const randomSex = Math.random() > 0.5 ? 'M' : 'F';

    console.log(`Testing with: ID=${randomId}, Name=${randomName}, Sex=${randomSex}`);

    let response = http.get(`${BASE_URL}/public/crocodiles/${randomId}/`);

    check(response, {
      '✅ Dynamic - Status OK': (r) => r.status === 200 || r.status === 404,
    });

    sleep(1);
  });
}

// ========================================
// EJEMPLO 10: MÚLTIPLES ENDPOINTS EN PARALELO
// ========================================
export function parallelRequests() {
  group('Parallel Requests', function () {
    // K6 maneja esto automáticamente con múltiples VUs
    // Pero puedes usar batch() para requests simultáneos
    const responses = http.batch([
      ['GET', `${BASE_URL}/public/crocodiles/1/`],
      ['GET', `${BASE_URL}/public/crocodiles/2/`],
      ['GET', `${BASE_URL}/public/crocodiles/3/`],
      ['GET', `${BASE_URL}/public/crocodiles/`],
    ]);

    // Validar todas las respuestas
    for (let i = 0; i < responses.length; i++) {
      check(responses[i], {
        [`✅ Batch Request ${i + 1} - Status 200`]: (r) => r.status === 200,
      });
    }

    sleep(1);
  });
}

// ========================================
// 📝 NOTAS DE USO:
// ========================================
// Para usar estos ejemplos:
// 1. Copia la función que necesites
// 2. Pégala en tu script principal
// 3. Llámala desde export default function()
// 4. Ajusta URLs y datos según tu API
//
// Ejemplo:
// export default function() {
//   authenticationFlow();
//   searchExample();
// }
// ========================================
