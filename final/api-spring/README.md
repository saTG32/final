# API Calendario (Spring Boot + PostgreSQL)

Cliente de la API Festivos. Genera y almacena el calendario anual clasificando cada día como laboral, fin de semana o festivo.

## Arquitectura Onion

```
apicalendario/
├── core/entidades
├── core/interfaces/repositorios
├── core/interfaces/servicios
├── core/DTOs
├── core/excepciones
├── aplicacion/servicios
├── aplicacion/seguridad
├── infraestructura/clientes
├── infraestructura/config
└── presentacion/controladores
```

## Endpoints

| Método | Ruta | Auth | Descripción |
|--------|------|------|-------------|
| GET | `/health` | No | Health check |
| POST | `/api/usuarios/login` | No | `{ usuario, clave }` → JWT |
| GET | `/api/calendario/festivos/{año}` | Sí | Festivos vía Express |
| GET | `/api/calendario/generar/{año}` | Sí | Genera calendario en BD |
| GET | `/api/calendario/listar/{año}` | Sí | Lista calendario guardado |

Header requerido: `Authorization: Bearer <token>` (expira en 30 min).

## Desarrollo local

```bash
# Requiere Java 17, Maven, PostgreSQL y API Express en :3000
mvn clean package -DskipTests
mvn spring-boot:run
```

## Variables

| Propiedad | Default | Descripción |
|-----------|---------|-------------|
| `festivos.api.url` | `http://localhost:3000` | URL base API Express |
| `spring.datasource.url` | `jdbc:postgresql://localhost:5432/calendario` | PostgreSQL |
| `spring.datasource.password` | `sa` | Contraseña BD |

En Docker se sobrescribe con `FESTIVOS_API_URL` y `SPRING_DATASOURCE_*`.

## Docker

El Dockerfile compila con Maven (multi-stage) y ejecuta con OpenJDK 17 Alpine.

```bash
docker build -t api-calendario:latest .
```

## Usuario de prueba

- Usuario: `admin`
- Clave: `123`
