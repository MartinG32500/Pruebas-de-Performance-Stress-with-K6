# 🔧 Ejemplos de Configuración

Este archivo contiene ejemplos de cómo personalizar tus tests de K6.

## 📝 Escenarios Comunes

### 1. Test de Carga Constante
```javascript
export const options = {
  stages: [
    { duration: '5m', target: 100 }, // 100 usuarios durante 5 minutos
  ],
};
```

### 2. Test de Spike (Pico Repentino)
```javascript
export const options = {
  stages: [
    { duration: '10s', target: 10 },   // Carga normal
    { duration: '10s', target: 200 },  // SPIKE: 200 usuarios de golpe
    { duration: '30s', target: 200 },  // Mantener el pico
    { duration: '10s', target: 10 },   // Volver a la normalidad
  ],
};
```

### 3. Test de Soak (Duración Prolongada)
```javascript
export const options = {
  stages: [
    { duration: '2m', target: 50 },    // Calentamiento
    { duration: '3h', target: 50 },    // 3 horas de carga constante
    { duration: '2m', target: 0 },     // Enfriamiento
  ],
};
```

## 🎯 Configuración de Umbrales (Thresholds)

### Umbrales Básicos
```javascript
thresholds: {
  http_req_duration: ['p(95)<500'],        // 95% bajo 500ms
  http_req_failed: ['rate<0.01'],          // Menos de 1% de errores
  http_reqs: ['rate>100'],                 // Más de 100 req/s
}
```

### Umbrales Avanzados
```javascript
thresholds: {
  'http_req_duration{type:api}': ['p(99)<1000'],      // Por tag
  'http_req_duration{name:Login}': ['avg<200'],       // Por nombre
  'http_req_duration': [
    'p(90)<400',
    'p(95)<800',
    'p(99)<2000',
    'max<5000'
  ],
}
```

## 🌐 Configuración de Requests

### Request con Headers
```javascript
const params = {
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN_HERE',
    'User-Agent': 'K6Performance/1.0',
  },
};

let response = http.get('https://api.example.com/data', params);
```

### POST Request
```javascript
const payload = JSON.stringify({
  username: 'testuser',
  password: 'testpass',
});

const params = {
  headers: {
    'Content-Type': 'application/json',
  },
};

let response = http.post('https://api.example.com/login', payload, params);
```

### Request con Timeout
```javascript
const params = {
  timeout: '30s',  // Timeout de 30 segundos
};

let response = http.get(url, params);
```

## 🔐 Manejo de Autenticación

### Bearer Token
```javascript
const TOKEN = __ENV.API_TOKEN || 'default-token';

const params = {
  headers: {
    'Authorization': `Bearer ${TOKEN}`,
  },
};
```

### Basic Auth
```javascript
const params = {
  auth: {
    username: 'user',
    password: 'pass',
  },
};
```

## 📊 Métricas Personalizadas

```javascript
import { Trend, Counter, Rate, Gauge } from 'k6/metrics';

// Crear métricas personalizadas
const customDuration = new Trend('custom_duration');
const failedRequests = new Counter('failed_requests');
const successRate = new Rate('success_rate');
const activeUsers = new Gauge('active_users');

export default function() {
  let response = http.get('https://example.com');
  
  // Registrar en métricas personalizadas
  customDuration.add(response.timings.duration);
  failedRequests.add(response.status !== 200 ? 1 : 0);
  successRate.add(response.status === 200);
  activeUsers.add(__VU);
}
```

## 🔄 Iteraciones Específicas

```javascript
export const options = {
  vus: 10,
  iterations: 100,  // Ejecutar exactamente 100 iteraciones totales
};
```

## ⏱️ Duración Fija

```javascript
export const options = {
  vus: 20,
  duration: '30s',  // Ejecutar durante exactamente 30 segundos
};
```

## 🌍 Variables de Entorno

### Usar en el script:
```javascript
const API_URL = __ENV.API_URL || 'https://default-url.com';
const API_KEY = __ENV.API_KEY || 'default-key';
```

### Ejecutar con variables:
```bash
k6 run -e API_URL=https://production.com -e API_KEY=abc123 script.js
```

## 📁 Estructura Recomendada para Proyectos Grandes

```
proyecto-k6/
├── scripts/
│   ├── common/
│   │   ├── config.js        # Configuraciones compartidas
│   │   ├── helpers.js       # Funciones auxiliares
│   │   └── constants.js     # Constantes
│   ├── scenarios/
│   │   ├── login-test.js
│   │   ├── checkout-test.js
│   │   └── search-test.js
│   └── tests/
│       ├── performance.js
│       └── stress.js
├── results/
└── README.md
```

## 🎨 Checks Avanzados

```javascript
import { check } from 'k6';

check(response, {
  'status es 200': (r) => r.status === 200,
  'no hay errores': (r) => !r.error,
  'response time < 500ms': (r) => r.timings.duration < 500,
  'tiene datos': (r) => r.json('data') !== undefined,
  'array no vacío': (r) => r.json('items').length > 0,
  'contiene texto': (r) => r.body.includes('success'),
  'header correcto': (r) => r.headers['Content-Type'] === 'application/json',
});
```

## 📌 Consejos Finales

1. **Empieza Simple**: Primero tests básicos, luego complejidad
2. **Mide Baseline**: Ejecuta tests en condiciones normales primero
3. **Incrementa Gradualmente**: No empieces con 1000 usuarios
4. **Monitorea el Servidor**: Usa herramientas como Grafana, Prometheus
5. **Documenta Resultados**: Guarda historial de tests
6. **Automatiza**: Integra con CI/CD (Jenkins, GitHub Actions)

## 🔗 Referencias Útiles

- Documentación oficial: https://k6.io/docs/
- Ejemplos: https://k6.io/docs/examples/
- API Reference: https://k6.io/docs/javascript-api/
- Foro de la comunidad: https://community.k6.io/
