# 📋 Registro de Tests Ejecutados

Usa este archivo para documentar los resultados de tus tests.
Esto te ayudará a hacer seguimiento del rendimiento a lo largo del tiempo.

---

## 🎯 Template de Registro

```markdown
### Test: [Nombre del Test]
- **Fecha**: DD/MM/YYYY
- **Hora**: HH:MM
- **Tipo**: Performance / Stress / Spike / Soak
- **Usuarios VU**: XX
- **Duración**: XX minutos
- **URL Probada**: https://...

#### Resultados:
- **Tiempo Promedio**: XXX ms
- **P95**: XXX ms
- **P99**: XXX ms
- **Tasa de Error**: X.XX%
- **Requests Totales**: XXXX
- **Throughput**: XX req/s

#### Estado: ✅ PASS / ❌ FAIL

#### Notas:
- [Observaciones importantes]
- [Problemas encontrados]
- [Mejoras sugeridas]

---
```

## 📊 Historial de Tests

### Test: Performance Baseline
- **Fecha**: [Fecha de tu primer test]
- **Hora**: --:--
- **Tipo**: Performance
- **Usuarios VU**: 10
- **Duración**: 50 segundos
- **URL Probada**: https://test-api.k6.io

#### Resultados:
- **Tiempo Promedio**: -- ms
- **P95**: -- ms
- **P99**: -- ms
- **Tasa de Error**: --%
- **Requests Totales**: ---
- **Throughput**: -- req/s

#### Estado: ✅ PASS / ❌ FAIL

#### Notas:
- Este es tu primer test
- Usa estos valores como referencia
- Documenta cualquier cambio significativo

---

### Test: [Próximo test]
- **Fecha**: --/--/----
- **Hora**: --:--
- **Tipo**: ---
- **Usuarios VU**: --
- **Duración**: -- minutos
- **URL Probada**: https://...

#### Resultados:
- **Tiempo Promedio**: -- ms
- **P95**: -- ms
- **P99**: -- ms
- **Tasa de Error**: --%
- **Requests Totales**: ---
- **Throughput**: -- req/s

#### Estado: ✅ PASS / ❌ FAIL

#### Notas:
- [Agrega tus notas aquí]

---

## 📈 Análisis de Tendencias

### ¿Cómo va el rendimiento?
- [ ] Mejorando (tiempos menores)
- [ ] Estable (tiempos similares)
- [ ] Degradándose (tiempos mayores)

### Factores que afectan el rendimiento:
- [ ] Cambios en el código
- [ ] Aumento de datos en la BD
- [ ] Cambios en infraestructura
- [ ] Mayor carga de usuarios reales
- [ ] Otros: _________________

### Acciones a tomar:
1. _______________________________
2. _______________________________
3. _______________________________

---

## 💡 Tips para Documentar

1. **Sé Consistente**: Documenta SIEMPRE después de ejecutar un test
2. **Sé Detallado**: Incluye contexto (ej: "después de deploy", "con caché activado")
3. **Compara**: Siempre compara con el test anterior
4. **Visualiza**: Adjunta capturas de pantalla si es útil
5. **Actúa**: Si hay degradación, documenta el plan de acción

---

**¡Mantén este log actualizado para ver la evolución de tu sistema! 📊**
