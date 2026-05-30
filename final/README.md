# Microservicios Festivos + Calendario

Sistema de microservicios universitarios integrados:

| Servicio | Tecnología | Puerto | Rol |
|----------|------------|--------|-----|
| **api-express** | Express + MongoDB | 3000 | Fuente de verdad de festivos colombianos |
| **api-spring** | Spring Boot + PostgreSQL | 8080 | Cliente de festivos + generador de calendario |

## Inicio rápido (Docker)

```bash
docker compose up -d --build
```

Espera ~1 minuto y ejecuta la verificación:

```powershell
.\scripts\verificar.ps1
```

## Documentación

| Archivo | Contenido |
|---------|-----------|
| [DESPLIEGUE.md](./DESPLIEGUE.md) | Comandos manuales, curl, Jenkins, troubleshooting |
| [postman/](./postman/) | Colección Postman importable |
| [api-express/README.md](./api-express/README.md) | API Festivos |
| [api-spring/README.md](./api-spring/README.md) | API Calendario |

## Arquitectura

```
┌─────────────┐     HTTP      ┌─────────────┐
│  api-spring │ ────────────► │ api-express │
│  (8080)     │  /festivos    │  (3000)     │
└──────┬──────┘               └──────┬──────┘
       │                             │
       ▼                             ▼
  PostgreSQL                      MongoDB
  (calendario)                    (festivos)
```

## Credenciales de prueba

- **Usuario:** `admin`
- **Clave:** `123`
- **Postgres:** `postgres` / `sa`

## CI/CD

Pipeline Jenkins definido en [Jenkinsfile](./Jenkinsfile). Configurar `REPO_URL` y la credencial `github-credentials` antes de usar.

## Estructura

```
project/
├── api-express/       # API Festivos
├── api-spring/        # API Calendario (Onion Architecture)
├── docker-compose.yml
├── Jenkinsfile
├── scripts/           # verificar.ps1 / verificar.sh
├── postman/           # Colección Postman
└── DESPLIEGUE.md
```
