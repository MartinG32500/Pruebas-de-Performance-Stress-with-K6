# ========================================
# 🎨 GENERADOR DE REPORTES HTML - K6
# ========================================
# Este script convierte los resultados JSON de K6
# en reportes HTML visuales y fáciles de leer.

import json
import os
from datetime import datetime

def generate_html_report(json_file, output_file, test_type):
    """
    Genera un reporte HTML a partir de un archivo JSON de K6
    """
    
    # Leer el archivo JSON
    print(f"📖 Leyendo resultados de: {json_file}")
    
    if not os.path.exists(json_file):
        print(f"❌ ERROR: No se encontró el archivo {json_file}")
        return False
    
    # Parsear métricas del JSON de K6
    metrics = parse_k6_json(json_file)
    
    if not metrics:
        print("⚠️  No se pudieron extraer métricas del archivo JSON")
        return False
    
    # Generar HTML
    html_content = f"""
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Reporte K6 - {test_type}</title>
        <style>
            * {{
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }}
            
            body {{
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                padding: 20px;
                color: #333;
            }}
            
            .container {{
                max-width: 1200px;
                margin: 0 auto;
                background: white;
                border-radius: 20px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                overflow: hidden;
            }}
            
            .header {{
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 40px;
                text-align: center;
            }}
            
            .header h1 {{
                font-size: 2.5em;
                margin-bottom: 10px;
            }}
            
            .header p {{
                font-size: 1.2em;
                opacity: 0.9;
            }}
            
            .summary {{
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
                padding: 40px;
                background: #f8f9fa;
            }}
            
            .metric-card {{
                background: white;
                padding: 25px;
                border-radius: 15px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.08);
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }}
            
            .metric-card:hover {{
                transform: translateY(-5px);
                box-shadow: 0 10px 25px rgba(0,0,0,0.15);
            }}
            
            .metric-card h3 {{
                color: #667eea;
                font-size: 0.9em;
                text-transform: uppercase;
                letter-spacing: 1px;
                margin-bottom: 10px;
            }}
            
            .metric-card .value {{
                font-size: 2.5em;
                font-weight: bold;
                color: #333;
                margin: 10px 0;
            }}
            
            .metric-card .unit {{
                color: #666;
                font-size: 0.9em;
            }}
            
            .status-badge {{
                display: inline-block;
                padding: 5px 15px;
                border-radius: 20px;
                font-size: 0.8em;
                font-weight: bold;
                margin-top: 10px;
            }}
            
            .status-success {{
                background: #d4edda;
                color: #155724;
            }}
            
            .status-warning {{
                background: #fff3cd;
                color: #856404;
            }}
            
            .status-error {{
                background: #f8d7da;
                color: #721c24;
            }}
            
            .details {{
                padding: 40px;
            }}
            
            .details h2 {{
                color: #667eea;
                margin-bottom: 20px;
                font-size: 1.8em;
            }}
            
            table {{
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
            }}
            
            table th {{
                background: #667eea;
                color: white;
                padding: 15px;
                text-align: left;
                font-weight: bold;
            }}
            
            table td {{
                padding: 12px 15px;
                border-bottom: 1px solid #eee;
            }}
            
            table tr:hover {{
                background: #f8f9fa;
            }}
            
            .footer {{
                background: #2c3e50;
                color: white;
                text-align: center;
                padding: 20px;
                font-size: 0.9em;
            }}
            
            .icon {{
                font-size: 2em;
                margin-bottom: 10px;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>📊 Reporte de {test_type}</h1>
                <p>Generado el {datetime.now().strftime('%d/%m/%Y a las %H:%M:%S')}</p>
            </div>
            
            <div class="summary">
                <div class="metric-card">
                    <div class="icon">⚡</div>
                    <h3>Tiempo de Respuesta Promedio</h3>
                    <div class="value">{metrics.get('avg_duration', 'N/A')}</div>
                    <div class="unit">milisegundos</div>
                    <span class="status-badge {get_status_class(metrics.get('avg_duration', 1000), 500)}">
                        {get_status_text(metrics.get('avg_duration', 1000), 500)}
                    </span>
                </div>
                
                <div class="metric-card">
                    <div class="icon">📈</div>
                    <h3>Requests Totales</h3>
                    <div class="value">{metrics.get('total_requests', 'N/A')}</div>
                    <div class="unit">peticiones</div>
                </div>
                
                <div class="metric-card">
                    <div class="icon">❌</div>
                    <h3>Tasa de Errores</h3>
                    <div class="value">{metrics.get('error_rate', 'N/A')}%</div>
                    <div class="unit">porcentaje</div>
                    <span class="status-badge {get_status_class(metrics.get('error_rate', 5), 1, inverse=True)}">
                        {get_status_text(metrics.get('error_rate', 5), 1, inverse=True)}
                    </span>
                </div>
                
                <div class="metric-card">
                    <div class="icon">👥</div>
                    <h3>Usuarios Virtuales</h3>
                    <div class="value">{metrics.get('max_vus', 'N/A')}</div>
                    <div class="unit">máximo concurrente</div>
                </div>
                
                <div class="metric-card">
                    <div class="icon">🚀</div>
                    <h3>Throughput</h3>
                    <div class="value">{metrics.get('requests_per_sec', 'N/A')}</div>
                    <div class="unit">req/segundo</div>
                </div>
                
                <div class="metric-card">
                    <div class="icon">⏱️</div>
                    <h3>Duración Total</h3>
                    <div class="value">{metrics.get('duration', 'N/A')}</div>
                    <div class="unit">segundos</div>
                </div>
            </div>
            
            <div class="details">
                <h2>📋 Detalles de Métricas</h2>
                <table>
                    <thead>
                        <tr>
                            <th>Métrica</th>
                            <th>Valor</th>
                            <th>Descripción</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>P90</strong></td>
                            <td>{metrics.get('p90', 'N/A')} ms</td>
                            <td>90% de requests bajo este tiempo</td>
                        </tr>
                        <tr>
                            <td><strong>P95</strong></td>
                            <td>{metrics.get('p95', 'N/A')} ms</td>
                            <td>95% de requests bajo este tiempo</td>
                        </tr>
                        <tr>
                            <td><strong>P99</strong></td>
                            <td>{metrics.get('p99', 'N/A')} ms</td>
                            <td>99% de requests bajo este tiempo</td>
                        </tr>
                        <tr>
                            <td><strong>Min Duration</strong></td>
                            <td>{metrics.get('min_duration', 'N/A')} ms</td>
                            <td>Tiempo de respuesta más rápido</td>
                        </tr>
                        <tr>
                            <td><strong>Max Duration</strong></td>
                            <td>{metrics.get('max_duration', 'N/A')} ms</td>
                            <td>Tiempo de respuesta más lento</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="footer">
                <p>🚀 Generado por K6 Performance Testing Tool</p>
                <p>Para más información visita: <a href="https://k6.io" style="color: #667eea;">https://k6.io</a></p>
            </div>
        </div>
    </body>
    </html>
    """
    
    # Guardar el HTML
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    print(f"✅ Reporte HTML generado: {output_file}")
    return True


def parse_k6_json(json_file):
    """
    Parsea el archivo JSON de K6 y extrae métricas clave
    """
    metrics = {
        'avg_duration': 0,
        'total_requests': 0,
        'error_rate': 0,
        'max_vus': 0,
        'requests_per_sec': 0,
        'duration': 0,
        'p90': 0,
        'p95': 0,
        'p99': 0,
        'min_duration': 0,
        'max_duration': 0
    }
    
    try:
        # El JSON de K6 tiene un formato especial, línea por línea
        durations = []
        requests = 0
        errors = 0
        vus = 0
        
        with open(json_file, 'r', encoding='utf-8', errors='ignore') as f:
            for line in f:
                try:
                    data = json.loads(line.strip())
                    
                    # Extraer métricas según el tipo
                    if data.get('type') == 'Point':
                        metric = data.get('metric', '')
                        value = data.get('data', {}).get('value', 0)
                        
                        if metric == 'http_req_duration':
                            durations.append(value)
                        elif metric == 'http_reqs':
                            requests += 1
                        elif metric == 'http_req_failed':
                            if value > 0:
                                errors += 1
                        elif metric == 'vus':
                            vus = max(vus, int(value))
                            
                except json.JSONDecodeError:
                    continue
        
        # Calcular métricas
        if durations:
            durations.sort()
            metrics['avg_duration'] = round(sum(durations) / len(durations), 2)
            metrics['min_duration'] = round(min(durations), 2)
            metrics['max_duration'] = round(max(durations), 2)
            
            # Percentiles
            p90_idx = int(len(durations) * 0.90)
            p95_idx = int(len(durations) * 0.95)
            p99_idx = int(len(durations) * 0.99)
            
            metrics['p90'] = round(durations[p90_idx] if p90_idx < len(durations) else durations[-1], 2)
            metrics['p95'] = round(durations[p95_idx] if p95_idx < len(durations) else durations[-1], 2)
            metrics['p99'] = round(durations[p99_idx] if p99_idx < len(durations) else durations[-1], 2)
        
        metrics['total_requests'] = requests
        metrics['error_rate'] = round((errors / requests * 100) if requests > 0 else 0, 2)
        metrics['max_vus'] = vus
        
        # Estimación de throughput y duración (puedes ajustar)
        metrics['requests_per_sec'] = round(requests / 50, 2) if requests > 0 else 0  # Asumiendo 50s de test
        metrics['duration'] = 50  # Ajustar según tu test real
        
    except Exception as e:
        print(f"❌ Error parseando JSON: {str(e)}")
        return None
    
    return metrics


def get_status_class(value, threshold, inverse=False):
    """
    Retorna la clase CSS según el valor y umbral
    """
    if inverse:
        return 'status-success' if value < threshold else 'status-error'
    return 'status-success' if value < threshold else 'status-warning'


def get_status_text(value, threshold, inverse=False):
    """
    Retorna el texto del status
    """
    if inverse:
        return '✅ Excelente' if value < threshold else '❌ Alto'
    return '✅ Óptimo' if value < threshold else '⚠️  Revisar'


# ========================================
# EJECUCIÓN PRINCIPAL
# ========================================
if __name__ == "__main__":
    print("🎨 ========================================")
    print("🎨 GENERADOR DE REPORTES HTML - K6")
    print("🎨 ========================================\n")
    
    # Verificar carpeta results
    if not os.path.exists('results'):
        os.makedirs('results')
        print("📁 Carpeta 'results' creada\n")
    
    # Generar reporte de Performance
    perf_json = 'results/performance-results.json'
    perf_html = 'results/performance-report.html'
    
    if os.path.exists(perf_json):
        print("📊 Generando reporte de Performance...")
        generate_html_report(perf_json, perf_html, "Test de Performance")
        print()
    else:
        print(f"⚠️  No se encontró {perf_json}\n")
    
    # Generar reporte de Stress
    stress_json = 'results/stress-results.json'
    stress_html = 'results/stress-report.html'
    
    if os.path.exists(stress_json):
        print("📊 Generando reporte de Stress...")
        generate_html_report(stress_json, stress_html, "Test de Stress")
        print()
    else:
        print(f"⚠️  No se encontró {stress_json}\n")
    
    print("✅ ========================================")
    print("✅ PROCESO COMPLETADO")
    print("✅ ========================================")
    print("\nAbre los archivos HTML en tu navegador para ver los reportes.")
    input("\nPresiona Enter para salir...")
