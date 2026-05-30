# API Festivos (Express + MongoDB)

Fuente de verdad de los festivos colombianos. Calcula fechas según 4 tipos:

1. **Fijos** — Año nuevo, Día del Trabajo, Independencia, Boyacá, Inmaculada, Navidad
2. **Ley de Puente** — Traslado al lunes siguiente
3. **Basados en Pascua** — Jueves Santo, Viernes Santo, Domingo de Pascua
4. **Pascua + Puente** — Ascensión, Corpus Christi, Sagrado Corazón

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/festivos/validar/{fecha}` | `{ fecha, esFestivo, nombre }` (YYYY-MM-DD) |
| GET | `/api/festivos/{año}` | Lista de festivos del año |
| GET | `/api/festivos/verificar/{año}/{mes}/{dia}` | Compatibilidad examen anterior |
| GET | `/api/festivos/obtener/{año}` | Compatibilidad examen anterior |

## Desarrollo local

```bash
cp .env.example .env
npm install
npm test          # pruebas unitarias de cálculo
npm start         # puerto 3000
```

Requiere MongoDB en `mongodb://localhost:27017/festivos`.

## Docker

```bash
docker build -t api-festivos:latest .
docker run -p 3000:3000 -e MONGODB_URI=mongodb://host.docker.internal:27017/festivos api-festivos:latest
```

## Colección MongoDB

Nombre: `festivos`

```json
{
  "dia": 1,
  "mes": 1,
  "nombre": "Año nuevo",
  "tipo": 1,
  "diasdepascua": null
}
```

Los datos se cargan automáticamente al iniciar (seed) o vía `iniciar.js` en Docker.
