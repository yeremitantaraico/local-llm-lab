### [2026-06-03] README principal del proyecto

- **README.md:** documentación general (instalación, arquitectura, variables de entorno, API y scripts).
- **frontend/index.html:** contador de visitas invisible compartido con el README (`page_id=yeremitantaraico.local-llm-lab`).

### [2026-06-03] Ajustes de layout y exportación MD en el chat

- **frontend/features/chat:** panel centrado, scroll de mensajes y exportación del historial en Markdown.

### [2026-06-03] Mejoras de UI del chat (responsive, export, markdown)

- **frontend/features/chat:** timestamps, exportación JSON/TXT y formato markdown en mensajes del asistente.

### [2026-06-03] Variables de personalización Ollama en backend

- **backend/.env.example:** parámetros opcionales del LLM (system prompt, temperature, keep_alive, etc.).

### [2026-06-03] Estado de la API en `GET /`

- **backend:** acceso directo a `http://localhost:3000/` responde con información de la API en JSON.

### [2026-06-03] URL del backend solo en vite.config.ts

- **frontend/vite.config.ts:** constante `backendUrl` para el proxy de desarrollo; retirado `VITE_BACKEND_URL` de `.env.development` y `.env.example`.

### [2026-06-03] Chat local con Ollama (frontend + backend)

- **Backend:** módulo `chat` con proxy a Ollama (`POST /api/chat`), lectura de configuración desde `backend/.env` y validación de variables. (`backend/src/modules/chat/`)
- **Backend:** `ConfigModule` global, prefijo `/api` y endpoint `GET /api/health`. (`backend/src/main.ts`, `backend/src/config/`)
- **Frontend:** interfaz de chat de atención (blanco/azul) bajo `features/chat/` con proxy inverso en Vite hacia el backend. (`frontend/src/features/chat/`, `frontend/vite.config.ts`)
- **Variables de entorno:** plantillas `.env.example` en backend y frontend; configuración Ollama (`OLLAMA_BASE_URL`, `OLLAMA_MODEL`, `OLLAMA_STREAM`).
