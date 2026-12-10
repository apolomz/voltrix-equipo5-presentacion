export interface ProfQuestion {
  pregunta: string;
  respuesta: string;
}

export interface SlideMetadata {
  id: number;
  shortTitle: string;
  rubricTag: string;
  speakerNotes: {
    duracion: string;
    guion: string;
    preguntas: [ProfQuestion, ProfQuestion];
  };
}

export const TEAM_MEMBERS = [
  'Jhoan Sebastian Fernandez',
  'Juan Fernando Duque Jojoa',
  'Jean Paul Davalos Valencia',
  'Joan Sebastian Rivera Henk',
  'Martin Stivensson',
];

export const SLIDES_META: SlideMetadata[] = [
  {
    id: 1,
    shortTitle: 'Portada',
    rubricTag: 'Voltrix Energy · Equipo 5',
    speakerNotes: {
      duracion: '30–40 s',
      guion:
        'Buenos días profesor y compañeros. Somos el Equipo 5 de Voltrix Energy y presentamos nuestro microservicio de Pronóstico de Generación. Este servicio estima la producción futura por microplanta usando descomposición de datos planta por planta, integrándose por HTTP real con Inventario (Eq 1), Telemetría (Eq 2) y Reportes (Eq 4), sirviendo al Equipo 6, desplegado en producción en AWS EC2 (13.59.129.153:8000) y orquestado como código en Floci EKS.',
      preguntas: [
        {
          pregunta: '¿Qué diferencia exactamente a este microservicio de los equipos proveedores?',
          respuesta:
            'Nosotros somos un servicio consumidor y procesador analítico: ingerimos históricos de Eq 1, Eq 2 y Eq 4, ejecutamos regresión lineal paralela planta por planta, persistimos en PostgreSQL 16 (JSONB) y exponemos el resultado para Eq 6 (Mantenimiento Predictivo).',
        },
        {
          pregunta: '¿El endpoint en AWS EC2 está operando en modo real o modo demo?',
          respuesta:
            'Está operando en modo real (DEMO_MODE=false) apuntando a las URLs de coordinación de los Equipos 1, 2 y 4, con DEMO_FALLBACK=true como última capa de resiliencia controlada.',
        },
      ],
    },
  },
  {
    id: 2,
    shortTitle: 'Problema y Contrato API',
    rubricTag: 'Contrato OpenAPI 3.0.3',
    speakerNotes: {
      duracion: '40–45 s',
      guion:
        'El reto de negocio de Voltrix Energy es escalar de 40 a 80 microplantas solares y eólicas sin degradar la latencia por procesamiento secuencial. Exponemos una API en FastAPI y Pydantic v2 con /pronosticos/generar, /pronosticos/{plantaId}, /dependencias/estado, /health y /openapi.yaml. Matemáticamente ajustamos una regresión lineal con np.polyfit(x, y, deg=1) con recorte físico >= 0 kWh para evitar energía negativa, e incluimos una capa adaptadora que normaliza Watts a kW dividiendo entre 1000.',
      preguntas: [
        {
          pregunta: '¿Cómo garantizan compatibilidad si un equipo envía camelCase o snake_case?',
          respuesta:
            'En app/schemas.py usamos Pydantic v2 con AliasChoices: SolicitudGeneracion acepta tanto planta_ids/horizonte_periodos como plantaIds/horizontePeriodos, validando fechas RFC 3339 con zona horaria y rango máximo de 31 días.',
        },
        {
          pregunta: '¿Por qué aplican np.maximum(..., 0.0) sobre la recta de regresión?',
          respuesta:
            'Si una planta presenta tendencia decreciente al final de la tarde, la extrapolación lineal podría arrojar valores negativos; físicamente una planta no genera energía negativa en la red, así que acotamos en 0.0 kWh.',
        },
      ],
    },
  },
  {
    id: 3,
    shortTitle: 'Cascada de Resiliencia',
    rubricTag: 'RA2 · Sistemas Distribuidos',
    speakerNotes: {
      duracion: '45 s',
      guion:
        'Para cumplir el RA2 diseñamos una cascada estricta de resiliencia en app/sources/service.py. Primero validamos la existencia y capacidadInstaladaKw en Inventario (Eq 1): si devuelve 404 propagamos 404 PLANTA_NO_ENCONTRADA sin enmascarar errores. Luego consultamos Reportes (Eq 4); si falla o devuelve menos de 2 observaciones, conmutamos automáticamente a Telemetría (Eq 2) paginando con X-Next-Offset. Solo si ambos fallan entra DEMO_FALLBACK calibrado. Además propagamos X-Request-Id, X-Equipo-Consumidor: equipo-5 y protegemos la RAM con _SEMAFORO_GENERACION.',
      preguntas: [
        {
          pregunta: '¿Qué ocurre si un cliente envía una planta inexistente y DEMO_FALLBACK está en true?',
          respuesta:
            'Inventario (Eq 1) responde 404 y DataInputService lanza PlantaNoEncontradaError (HTTP 404) inmediatamente; el fallback sintético jamás oculta una planta que no existe en el inventario.',
        },
        {
          pregunta: '¿Cómo evitan que una ráfaga de peticiones POST sature la memoria de la EC2?',
          respuesta:
            'En app/main.py tenemos _SEMAFORO_GENERACION = threading.Semaphore(MAX_CONCURRENT_REQUESTS) con adquisición no bloqueante (blocking=False). Si está ocupado responde inmediatamente HTTP 429 SOBRECARGA con header Retry-After: 1.',
        },
      ],
    },
  },
  {
    id: 4,
    shortTitle: 'Estrategia de Paralelismo',
    rubricTag: 'RA1 · Programación Paralela',
    speakerNotes: {
      duracion: '45 s',
      guion:
        'Para el RA1 implementamos descomposición de datos planta por planta en app/forecast.py. Cada planta es independiente y no comparte estado mutable. Ofrecemos tres caminos equivalentes: secuencial, ThreadPoolExecutor y ProcessPoolExecutor con contexto spawn y chunksize dinámico. Clave de ingeniería: en el Dockerfile fijamos OPENBLAS_NUM_THREADS=1 y OMP_NUM_THREADS=1 para evitar que cada worker cree hilos internos de BLAS y cause sobre-suscripción de CPU. Además elegimos ThreadPool (2 workers) en EC2 para no duplicar memoria.',
      preguntas: [
        {
          pregunta: '¿Por qué fijaron OPENBLAS_NUM_THREADS=1 y OMP_NUM_THREADS=1 en el Dockerfile?',
          respuesta:
            'Porque NumPy enlaza con OpenBLAS; si cada worker del pool lanzara sus propios hilos BLAS (p. ej. 4 u 8 hilos por proceso), tendríamos N*M hilos compitiendo por los mismos núcleos, degradando el rendimiento por cambio de contexto.',
        },
        {
          pregunta: '¿Cómo determinan el chunksize en ProcessPoolExecutor?',
          respuesta:
            'Usamos chunksize = max(1, len(tareas) // (workers * 4)), generando aproximadamente 4 bloques por worker para amortizar el costo de serialización (pickle/IPC) sin desbalancear la carga.',
        },
      ],
    },
  },
  {
    id: 5,
    shortTitle: 'Benchmark Empírico',
    rubricTag: 'RA1 · Métricas Reproducibles',
    speakerNotes: {
      duracion: '45 s',
      guion:
        'Aquí vemos los datos reales extraídos de los JSON en benchmarks/ sobre AMD Ryzen 5 5600G (6 núcleos, 12 hilos lógicos). Pueden observar dos fenómenos claros: con 80 plantas y series cortas (30k muestras) con 2 workers, ThreadPool es más rápido (119.7 ms vs 153.1 ms) porque evita el costo de IPC. Pero al escalar a 100k muestras con 8 workers en WSL2, el cómputo domina y ProcessPool alcanza 2.31× de speedup (273.5 ms vs 632.4 ms), mientras los hilos se limitan a 1.56× por el GIL en partes no vectorizadas.',
      preguntas: [
        {
          pregunta: '¿Por qué el arranque frío de ProcessPool (0.35–0.58 s) no penaliza las peticiones?',
          respuesta:
            'Porque app/forecast.py mantiene pools reutilizables protegidos con _LOCK_POOLS; el arranque frío ocurre solo en la primera petición o en el warmup del benchmark, y las demás reutilizan los workers vivos.',
        },
        {
          pregunta: '¿Cómo verificaron que el cálculo paralelo da exactamente lo mismo que el secuencial?',
          respuesta:
            'Tanto scripts/benchmark.py como tests/test_equivalencia.py comparan todas las predicciones de los tres backends contra la línea base usando numpy.allclose, validando equivalencia numérica exacta.',
        },
      ],
    },
  },
  {
    id: 6,
    shortTitle: 'Despliegue AWS EC2 y RAM',
    rubricTag: 'RA3 · Contenedores y Límites',
    speakerNotes: {
      duracion: '40 s',
      guion:
        'En producción sobre AWS EC2 (1 GiB de RAM) diseñamos un presupuesto estricto en docker-compose.yaml: el contenedor de la API tiene mem_limit de 384 MiB (1.0 CPU, usuario no-root appuser UID 10001) y PostgreSQL 16 Alpine tiene mem_limit de 256 MiB con shared_buffers=64MB y max_connections=20, sumando un tope de 640 MiB y dejando holgura al sistema operativo y swap. Además PostgreSQL vive en la red bridge aislada voltrix-network sin ningún puerto expuesto al exterior.',
      preguntas: [
        {
          pregunta: '¿Por qué no usan ProcessPoolExecutor dentro de la instancia EC2?',
          respuesta:
            'Cada proceso spawn en Python importa NumPy y duplica decenas de megabytes en RAM; con 4 u 8 procesos superaríamos rápidamente los 384 MiB del contenedor y provocaríamos OOMKill en una instancia de 1 GiB.',
        },
        {
          pregunta: '¿Cómo aseguran persistencia y seguridad mínima en PostgreSQL?',
          respuesta:
            'La base de datos no expone puertos en docker-compose.yaml (solo accesible en voltrix-network), persiste en el volumen nombrado voltrix-equipo5-postgres-data y su salud se verifica con pg_isready antes de arrancar la API.',
        },
      ],
    },
  },
  {
    id: 7,
    shortTitle: 'Orquestación Floci EKS',
    rubricTag: 'RA3 · Kubernetes e IaC',
    speakerNotes: {
      duracion: '45 s',
      guion:
        'Para la orquestación Kubernetes como código usamos Floci emulando AWS IAM y EKS sobre k3s en dos scripts idempotentes: crear-cluster levanta Floci en el puerto 4566, crea el rol del clúster y un usuario IAM deployer con política de mínimo privilegio que únicamente autoriza eks:DescribeCluster sobre el ARN del clúster voltrix-equipo5. Luego desplegar-api construye la imagen linux/amd64, la importa directo al containerd de k3s con ctr y aplica los 6 manifiestos k8s/, logrando 2 réplicas API con RollingUpdate y PostgreSQL compartido.',
      preguntas: [
        {
          pregunta: '¿Por qué el Deployment usa imagePullPolicy: Never?',
          respuesta:
            'Para evitar depender de un registry externo durante la emulación local: desplegar-api importa el tar de la imagen directamente en el namespace k8s.io de containerd dentro del nodo k3s de Floci.',
        },
        {
          pregunta: '¿Qué diferencia hay entre la readinessProbe y la livenessProbe del Deployment?',
          respuesta:
            'La readinessProbe consulta HTTP GET /health (requiere API + PostgreSQL listos para recibir tráfico del Service ClusterIP), mientras la livenessProbe es un tcpSocket al puerto 8000 para no reiniciar los pods en bucle si PostgreSQL tarda unos segundos en iniciar.',
        },
      ],
    },
  },
  {
    id: 8,
    shortTitle: 'Consumo Real entre Células',
    rubricTag: 'RA2 · Integración en Vivo',
    speakerNotes: {
      duracion: '40 s',
      guion:
        'Esta diapositiva muestra la integración real entre células en clase. A la izquierda evidenciamos cómo nuestro microservicio consume Inventario (Eq 1), Telemetría (Eq 2) y Reportes (Eq 4) enviando X-Equipo-Consumidor: equipo-5 y trazando X-Request-Id. Destacamos un caso real ocurrido en vivo: Reportes no tenía registros para PL-002 y PL-003, y nuestra cascada conmutó automáticamente a Telemetría (W -> kW). A la derecha, el Equipo 6 (Mantenimiento Predictivo) consume nuestro GET /pronosticos/{plantaId} con 200 OK.',
      preguntas: [
        {
          pregunta: '¿Cómo supieron qué ocurrió cuando Reportes no devolvió datos para PL-002?',
          respuesta:
            'Porque emitimos un log estructurado indicando observaciones insuficientes en Reportes, disparamos el adaptador de Telemetría paginando por X-Next-Offset e incluimos una advertencia explícita en el campo advertencias del JSON de respuesta.',
        },
        {
          pregunta: '¿Cómo gestionan las URLs de los demás equipos sin quemarlas en el código?',
          respuesta:
            'Todas las URLs (INVENTARIO_BASE_URL, TELEMETRIA_BASE_URL, REPORTES_BASE_URL) se inyectan exclusivamente por variables de entorno (.env en EC2 y ConfigMap en K8s); en el código fuente no hay ninguna IP ni secreto hardcodeado.',
        },
      ],
    },
  },
  {
    id: 9,
    shortTitle: 'Pruebas y CI/CD',
    rubricTag: '122 Tests · GitHub Actions',
    speakerNotes: {
      duracion: '35–40 s',
      guion:
        'La calidad del microservicio está respaldada por 122 pruebas automatizadas en pytest cubriendo cálculo, equivalencia numérica, contratos reales de Equipos 1, 2 y 4 con httpx.MockTransport, cascada de fallos, semáforo 429 y esquema OpenAPI. El pipeline en .github/workflows/ci-cd.yml corre pytest, valida sintaxis y levanta smoke_demo en Docker, publica la imagen en GHCR y despliega por SSH en EC2 con rollback automático si /health no responde "disponible".',
      preguntas: [
        {
          pregunta: '¿Por qué construyen la imagen Docker en GitHub Actions y no dentro de la EC2?',
          respuesta:
            'Construir en GitHub Actions y descargar desde GHCR evita picos de CPU/RAM durante el build en la EC2 de 1 GiB y evita necesitar git o herramientas de compilación instaladas en el servidor.',
        },
        {
          pregunta: '¿Qué pasa si la nueva versión falla en producción durante el deploy?',
          respuesta:
            'scripts/deploy_ec2.sh guarda el tag de la imagen previa antes de hacer pull; si el polling de 60 segundos a /health falla, restaura automáticamente la imagen anterior en caché local (--pull never).',
        },
      ],
    },
  },
  {
    id: 10,
    shortTitle: '¿Qué aprendimos?',
    rubricTag: 'Conclusiones',
    speakerNotes: {
      duracion: '35–40 s',
      guion:
        'Para cerrar, ¿qué aprendimos de este proyecto? Primero, que integrar microservicios de otros equipos en vivo nunca es solo pegar URLs: nos tocó adaptar unidades distintas como Watts y kWh, y manejar casos donde un servicio no tiene datos sin ocultar errores reales como un 404. Segundo, que el paralelismo depende del entorno: en local ProcessPool vuela, pero en una EC2 de 1 GiB de RAM toca cuidar cada mega con hilos, límites en Docker y control de concurrencia. Y tercero, que tener logs con X-Request-Id, pruebas automáticas y CI/CD nos salvó al depurar en clase. Muchas gracias, quedamos atentos a sus preguntas.',
      preguntas: [
        {
          pregunta: 'Si mañana tuvieran que escalar a 1,000 plantas en tiempo real, ¿qué cambiarían primero?',
          respuesta:
            'Separaríamos la API stateless de los workers de pronóstico usando una cola (SQS/RabbitMQ) y un Deployment con HorizontalPodAutoscaler en Kubernetes para escalar réplicas independientes según CPU/cola.',
        },
        {
          pregunta: '¿Qué métrica o práctica fue la más determinante para la estabilidad en EC2?',
          respuesta:
            'Combinar mem_limit explícito (384m + 256m), THREADS=1 en OpenBLAS, backend thread con 2 workers y el semáforo de admisión MAX_CONCURRENT_REQUESTS=1 para evitar picos simultáneos de memoria.',
        },
      ],
    },
  },
];
