<p align="center">
  <img src="frontend/public/favicon.svg" alt="Local LLM Lab" width="128" />
</p>

<h1 align="center">Local LLM Lab</h1>

<p align="center">
  Laboratorio fullstack para probar un chat de atención al cliente conectado a un LLM local.
</p>

<p align="center">
  <a href="https://github.com/yeremitantaraico/local-llm-lab">
    <img src="https://img.shields.io/badge/repo-local--llm--lab-181717?style=flat&logo=github&logoColor=white" alt="Repositorio" />
  </a>
  <a href="https://nestjs.com/">
    <img src="https://img.shields.io/badge/NestJS-11-E0234E?style=flat&logo=nestjs&logoColor=white" alt="NestJS" />
  </a>
  <a href="https://react.dev/">
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black" alt="React" />
  </a>
  <a href="https://vite.dev/">
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" />
  </a>
  <a href="https://www.typescriptlang.org/">
    <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  </a>
  <a href="https://ollama.com/">
    <img src="https://img.shields.io/badge/Ollama-local-000000?style=flat" alt="Ollama" />
  </a>
  <a href="https://pnpm.io/">
    <img src="https://img.shields.io/badge/pnpm-workspace-F69220?style=flat&logo=pnpm&logoColor=white" alt="pnpm" />
  </a>
</p>

<p align="center">
  <img src="https://visitor-badge.laobi.icu/badge?page_id=yeremitantaraico.local-llm-lab" alt="Visitas al repositorio" />
</p>

---

## Descripción

**Local LLM Lab** es un monorepo con dos aplicaciones:

- **Frontend:** interfaz de chat tipo atención al cliente.
- **Backend:** API REST en NestJS que reenvía las conversaciones a **Ollama** y centraliza la configuración del modelo en `backend/.env`.

Repositorio: [github.com/yeremitantaraico/local-llm-lab](https://github.com/yeremitantaraico/local-llm-lab)

## Arquitectura

| Carpeta | Rol | Stack |
|---------|-----|--------|
| `frontend/` | UI de chat | React 19, Vite 8, TypeScript |
| `backend/` | API y puente al LLM | NestJS 11, TypeScript |

## Variables de entorno

### Backend (`backend/.env`)

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `PORT` | Puerto de la API | `3000` |
| `OLLAMA_BASE_URL` | URL base de Ollama | `http://127.0.0.1:11434` |
| `OLLAMA_MODEL` | Modelo a usar | `llama3.2:3b` |
| `OLLAMA_STREAM` | Streaming (`false` recomendado) | `false` |
| `OLLAMA_SYSTEM_PROMPT` | Personalidad del asistente | Texto en español |
| `OLLAMA_KEEP_ALIVE` | Tiempo en memoria del modelo | `5m` |
| `OLLAMA_TEMPERATURE` | Creatividad (opcional) | `0.7` |
| `OLLAMA_TOP_P` | Muestreo (opcional) | `0.9` |
| `OLLAMA_NUM_PREDICT` | Máximo de tokens (opcional) | `512` |

Consulta `backend/.env.example` para el listado completo.

### Frontend (`frontend/.env`)

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_APP_NAME` | Título en la UI | `Local LLM Lab` |
| `VITE_API_URL` | Base de la API (relativa) | `/api` |

En desarrollo, el proxy de Vite apunta al backend en `frontend/vite.config.ts` (`backendUrl`).

## API del backend

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/` | Estado de la API (nombre, versión, endpoints) |
| `GET` | `/api/health` | Health check |
| `POST` | `/api/chat` | Envía mensajes al LLM local |

Ejemplo de petición a Ollama vía backend:

```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d "{\"messages\":[{\"role\":\"user\",\"content\":\"Hola\"}]}"
```

## Estructura del proyecto

```text
local-llm-lab/
├── backend/
│   └── src/
│       ├── modules/chat/     # Chat → Ollama
│       └── config/           # Validación de .env
├── frontend/
│   └── src/
│       ├── features/chat/    # UI, hooks, exportación
│       └── shared/           # Config compartida
└── README.md
```

## Licencia
Proyecto público desarrollado con fines educativos y de demostración para prácticas locales de integración frontend-backend con un LLM Local.