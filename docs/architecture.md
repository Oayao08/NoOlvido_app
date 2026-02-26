# RecallAI - Arquitectura General (Fase 1)

## 1) Visión del sistema
RecallAI es una plataforma de aprendizaje adaptativo enfocada en detectar riesgo de olvido y programar repasos diarios.

### Módulos principales
1. **Auth & Identity**
   - Registro/login con JWT (access + refresh tokens).
   - Roles iniciales: `student` (extensible a `admin`/`mentor`).
2. **Ingesta de contenido**
   - Carga de notas en PDF o texto plano.
   - Extracción de texto, limpieza y chunking semántico.
3. **Motor IA de preguntas**
   - Prompting sobre fragmentos por tema.
   - Generación de preguntas test (4 opciones + explicación).
4. **Motor de aprendizaje (Spaced Repetition)**
   - SM-2 simplificado para calcular `next_review_at`.
   - Cálculo de `retention_score` y clasificación de riesgo.
5. **Dashboard analítico**
   - Temas dominados, en riesgo y próximos repasos.
6. **Planificador diario**
   - Generación automática de sesiones con priorización por olvido.

## 2) Arquitectura lógica

```text
[React + Tailwind]
   |
   | HTTPS + JWT
   v
[FastAPI API Gateway]
   |- Auth Service
   |- Notes Service (PDF/Text ingestion)
   |- AI Question Service (OpenAI)
   |- Review Service (SM-2 + scoring)
   |- Dashboard Service (KPIs)
   |
   +--> PostgreSQL (datos transaccionales)
   +--> Object Storage (PDFs, opcional: S3/MinIO)
```

## 3) Decisiones técnicas de producción
- **FastAPI**: rendimiento, tipado y validación robusta.
- **PostgreSQL**: consistencia relacional + JSON nativo para opciones de preguntas.
- **SQLAlchemy 2.0**: modelos tipados y mantenibles.
- **JWT**: autenticación stateless para SPA React.
- **Workers asíncronos (siguiente fase)**: procesado PDF/IA en background (Celery/RQ).
- **Observabilidad (siguiente fase)**: trazas, métricas y logs estructurados.

## 4) Modelo de datos (visión)

### Entidades principales
- `users`: cuentas de estudiante.
- `notes`: apuntes cargados por el usuario (pdf/text).
- `topics`: temas extraídos o definidos manualmente.
- `questions`: banco de preguntas generado por IA.
- `study_sessions`: sesión diaria de repaso.
- `user_answers`: respuestas del alumno.
- `review_events`: historial del algoritmo SM-2 por tema.

### Relaciones
- 1 usuario -> N notas
- 1 nota -> N temas
- 1 tema -> N preguntas
- 1 usuario -> N sesiones
- 1 sesión -> N respuestas
- 1 pregunta -> N respuestas
- 1 tema -> N review_events

## 5) Flujo principal end-to-end
1. Usuario sube PDF.
2. Backend extrae texto y crea `notes` + `topics`.
3. Servicio IA genera `questions` por tema.
4. Usuario completa sesión de test -> `study_sessions` y `user_answers`.
5. Motor SM-2 actualiza `topics` (`interval_days`, `easiness_factor`, `next_review_at`).
6. Dashboard consulta KPIs y temas a repasar hoy.

## 6) KPIs operativos y de aprendizaje
- Accuracy por sesión.
- % temas en riesgo de olvido (`next_review_at < now` + bajo rendimiento).
- Tiempo medio hasta dominio.
- Tasa de cumplimiento de repasos diarios.

## 7) Riesgos y mitigaciones
- **Calidad de extracción PDF**: fallback OCR (fase posterior).
- **Coste de IA**: cachear prompts/respuestas y limitar tokens.
- **Drift de dificultad**: calibrar prompts y añadir revisión manual opcional.
- **Escalabilidad**: mover generación de preguntas a cola asíncrona.
