# Despliegue de Microservicios - Festivos + Calendario

## Estructura del proyecto

```
project/
├── api-express/          # API Festivos (Express + MongoDB)
├── api-spring/           # API Calendario (Spring Boot + PostgreSQL)
├── docker-compose.yml
├── Jenkinsfile
└── DESPLIEGUE.md
```

## Credenciales y configuraciones a ajustar

| Variable | Valor por defecto | Dónde cambiarla |
|----------|-------------------|-----------------|
| Usuario PostgreSQL | `postgres` | `docker-compose.yml`, `application.properties` |
| Contraseña PostgreSQL | `sa` | `docker-compose.yml`, `application.properties` |
| Base de datos | `calendario` | `docker-compose.yml` |
| Usuario de prueba | `admin` | `data.sql`, `InicializadorDatos.java` |
| Clave de prueba | `123` | `data.sql`, `InicializadorDatos.java` |
| URL API Festivos (local) | `http://localhost:3000` | `application.properties` |
| URL API Festivos (Docker) | `http://api-express:3000` | `docker-compose.yml` → `FESTIVOS_API_URL` |
| Repositorio GitHub | `TU_USUARIO/TU_REPOSITORIO` | `Jenkinsfile` → `REPO_URL` |
| Credenciales Jenkins | `github-credentials` | Configuración de Jenkins |

---

## 1. Despliegue con Docker Compose (recomendado)

```bash
# Desde la raíz del proyecto
docker compose up -d --build
```

Servicios expuestos:

| Servicio | URL |
|----------|-----|
| API Festivos | http://localhost:3000 |
| API Calendario | http://localhost:8080 |
| MongoDB | localhost:27017 |
| PostgreSQL | localhost:5432 |

---

## 2. Despliegue manual paso a paso

### Crear red Docker

```bash
docker network create redfestivos
```

### MongoDB

```bash
docker run -d \
  --name mongodb \
  --network redfestivos \
  -p 27017:27017 \
  -v mongo_data:/data/db \
  -v ./api-express/iniciar.js:/docker-entrypoint-initdb.d/iniciar.js:ro \
  mongo:6
```

### PostgreSQL

```bash
docker run -d \
  --name postgresql \
  --network redfestivos \
  -p 5432:5432 \
  -e POSTGRES_DB=calendario \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=sa \
  -v postgres_data:/var/lib/postgresql/data \
  -v ./api-spring/docker/initdb/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql:ro \
  -v ./api-spring/docker/initdb/data.sql:/docker-entrypoint-initdb.d/02-data.sql:ro \
  postgres:15
```

### Construir imágenes

```bash
docker build -t api-festivos:latest ./api-express
docker build -t api-calendario:latest ./api-spring
```

> La imagen Spring compila el JAR dentro del Dockerfile (multi-stage). También puedes compilar localmente con `mvn clean package -DskipTests` en `api-spring/`.

### Ejecutar API Express

```bash
docker run -d \
  --name api-express \
  --network redfestivos \
  -p 3000:3000 \
  -e PORT=3000 \
  -e MONGODB_URI=mongodb://mongodb:27017/festivos \
  api-festivos:latest
```

### Ejecutar API Spring

```bash
docker run -d \
  --name api-spring \
  --network redfestivos \
  -p 8080:8080 \
  -e SPRING_DATASOURCE_URL=jdbc:postgresql://postgresql:5432/calendario \
  -e SPRING_DATASOURCE_USERNAME=postgres \
  -e SPRING_DATASOURCE_PASSWORD=sa \
  -e FESTIVOS_API_URL=http://api-express:3000 \
  api-calendario:latest
```

---

## 3. Pruebas automatizadas

### Script de verificación (recomendado)

Con los contenedores corriendo:

```powershell
# Windows
.\scripts\verificar.ps1
```

```bash
# Linux / Mac / Git Bash
chmod +x scripts/verificar.sh
./scripts/verificar.sh
```

### Pruebas unitarias Express

```bash
cd api-express
npm test
```

### Colección Postman

Importar el archivo:

`postman/Microservicios-Festivos.postman_collection.json`

Variables de la colección:
- `expressUrl`: http://localhost:3000
- `springUrl`: http://localhost:8080
- `anio`: 2024

Ejecutar primero **Login** para guardar el token automáticamente.

---

## 4. Pruebas con curl

### API Express (Festivos)

```bash
# Health check
curl http://localhost:3000/health

# Validar fecha festiva
curl http://localhost:3000/api/festivos/validar/2024-01-01

# Validar fecha no festiva
curl http://localhost:3000/api/festivos/validar/2024-01-02

# Fecha inválida (400)
curl http://localhost:3000/api/festivos/validar/2024-02-30

# Listar festivos del año
curl http://localhost:3000/api/festivos/2024
```

Respuesta esperada de validar:

```json
{
  "fecha": "2024-01-01",
  "esFestivo": true,
  "nombre": "Año nuevo"
}
```

### API Spring (Calendario)

```bash
# Login (público)
curl -X POST http://localhost:8080/api/usuarios/login \
  -H "Content-Type: application/json" \
  -d "{\"usuario\":\"admin\",\"clave\":\"123\"}"
```

Guardar el token de la respuesta:

```bash
TOKEN="eyJ..."
```

```bash
# Obtener festivos consumiendo Express (requiere token)
curl http://localhost:8080/api/calendario/festivos/2024 \
  -H "Authorization: Bearer $TOKEN"

# Generar calendario del año
curl http://localhost:8080/api/calendario/generar/2024 \
  -H "Authorization: Bearer $TOKEN"

# Listar calendario generado
curl http://localhost:8080/api/calendario/listar/2024 \
  -H "Authorization: Bearer $TOKEN"

# Sin token (401)
curl http://localhost:8080/api/calendario/listar/2024
```

---

## 5. Jenkins CI/CD

1. Instalar plugins: **Git**, **Pipeline**, **GitHub Integration**.
2. Crear credencial `github-credentials` (usuario + token de GitHub).
3. Crear pipeline job apuntando al `Jenkinsfile` del repositorio.
4. Configurar webhook en GitHub hacia Jenkins (push a `main`).
5. Ajustar `REPO_URL` en el `Jenkinsfile`.

Etapas del pipeline:

1. Clonar repositorio
2. Construir imágenes Docker
3. Detener contenedores anteriores
4. Desplegar con `docker compose up -d --build`
5. Pruebas de humo (health, login, festivos)

---

## 6. Desarrollo local sin Docker

### Express

```bash
cd api-express
npm install
set PORT=3000
set MONGODB_URI=mongodb://localhost:27017/festivos
npm start
```

### Spring

```bash
cd api-spring
mvn clean package -DskipTests
mvn spring-boot:run
```

Asegúrate de tener MongoDB y PostgreSQL corriendo localmente con las mismas credenciales.

---

## 7. Endpoints completos

### Express (`/api/festivos`)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/validar/{fecha}` | Valida festivo (YYYY-MM-DD) |
| GET | `/{año}` | Lista festivos del año |
| GET | `/verificar/{año}/{mes}/{dia}` | Compatibilidad examen anterior |
| GET | `/obtener/{año}` | Compatibilidad examen anterior |

### Spring

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| POST | `/api/usuarios/login` | No | Login JWT |
| GET | `/api/calendario/festivos/{año}` | Sí | Festivos vía Express |
| GET | `/api/calendario/generar/{año}` | Sí | Genera calendario |
| GET | `/api/calendario/listar/{año}` | Sí | Lista calendario |

---

## 8. Solución de problemas

- **503 en Spring al consultar festivos**: Express no está disponible. Verificar `FESTIVOS_API_URL` y que `api-express` esté corriendo.
- **401 en Spring**: Token ausente, expirado (30 min) o inválido.
- **Spring no conecta a Postgres al iniciar**: Esperar unos segundos y reiniciar `api-spring`.
- **MongoDB sin datos**: Borrar volumen `mongo_data` y volver a levantar compose para ejecutar `iniciar.js`.
