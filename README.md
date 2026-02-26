# RecallAI

Aplicación web para estudiantes que identifica temas con riesgo de olvido y construye repasos diarios personalizados con repetición espaciada.

## Fase 1 (actual): arquitectura y diseño de base de datos

Este entregable incluye:
- Arquitectura de referencia para producción.
- Estructura completa de carpetas objetivo.
- Modelo relacional inicial en SQLAlchemy 2.0 para PostgreSQL.
- Hoja de ruta por fases para implementación backend/frontend/IA.

> Documento de arquitectura: `docs/architecture.md`

---

## Estructura de carpetas propuesta

```text
recallai/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py
│   │   │   └── v1/
│   │   │       ├── auth.py
│   │   │       ├── notes.py
│   │   │       ├── questions.py
│   │   │       ├── reviews.py
│   │   │       └── dashboard.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── logging.py
│   │   ├── db/
│   │   │   ├── base.py
│   │   │   ├── session.py
│   │   │   └── migrations/
│   │   ├── models/
│   │   │   ├── enums.py
│   │   │   ├── user.py
│   │   │   ├── note.py
│   │   │   ├── topic.py
│   │   │   ├── question.py
│   │   │   ├── study.py
│   │   │   └── __init__.py
│   │   ├── schemas/
│   │   ├── services/
│   │   │   ├── auth_service.py
│   │   │   ├── pdf_service.py
│   │   │   ├── ai_question_service.py
│   │   │   ├── spaced_repetition_service.py
│   │   │   └── dashboard_service.py
│   │   ├── workers/
│   │   └── main.py
│   ├── tests/
│   ├── pyproject.toml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadNotes.jsx
│   │   │   ├── QuizSession.jsx
│   │   │   └── DashboardCards.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   └── StudyPage.jsx
│   │   ├── services/
│   │   │   ├── apiClient.js
│   │   │   ├── authApi.js
│   │   │   ├── notesApi.js
│   │   │   └── reviewApi.js
│   │   └── App.jsx
│   ├── package.json
│   └── Dockerfile
└── docs/
    └── architecture.md
```

---

## Esquema de datos diseñado (SQLAlchemy)

Modelos implementados en `backend/app/models`:
- `User`
- `Note`
- `Topic`
- `Question`
- `StudySession`
- `UserAnswer`
- `ReviewEvent`
- Enums: `StudyStatus`, `NoteSourceType`

### Campos clave para repetición espaciada
En `Topic`:
- `easiness_factor`
- `interval_days`
- `repetition_count`
- `next_review_at`
- `last_review_at`
- `retention_score`
- `status`

Esto permite ejecutar un algoritmo SM-2 simplificado y clasificar temas en riesgo de olvido.

---

## Plan de implementación por fases

### Fase 1 — Arquitectura y datos (completada en este commit)
- Diseño de arquitectura.
- Definición de entidades y relaciones.
- Scaffold inicial de backend/frontend.

### Fase 2 — Backend Core
- FastAPI app + routers v1.
- Registro/login JWT.
- CRUD de notas y temas.
- Extracción de texto PDF (PyPDF2).

### Fase 3 — IA y generación de tests
- Integración OpenAI API.
- Generación de preguntas test por tema.
- Persistencia robusta de banco de preguntas.

### Fase 4 — Spaced Repetition + dashboard
- Servicio SM-2 simplificado.
- Cálculo de riesgo de olvido.
- Endpoints de dashboard y sesión diaria.

### Fase 5 — Frontend React
- Login/Register.
- Carga de apuntes.
- Flujo de test y feedback.
- Dashboard con KPIs y próximos repasos.

### Fase 6 — Hardening de producción
- Migraciones Alembic.
- Test unitarios/integración.
- Rate limiting, observabilidad y seguridad.
- Docker Compose (API + DB + Frontend).

---

## Cómo ejecutar localmente (objetivo cuando Fase 2+ esté implementada)

### Backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Base de datos
- PostgreSQL local (o Docker) con DB `recallai`.
- Configurar `DATABASE_URL` en `.env`.

---

## Notas
Este repositorio está preparado para avanzar en iteraciones. El siguiente paso recomendado es implementar API de autenticación + carga de apuntes y extracción PDF.
