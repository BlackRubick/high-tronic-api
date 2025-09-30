# API REST Facturación SIEEG

## Endpoints

- `POST /api/register` — Registro de usuario (admin o vendedor)
- `POST /api/login` — Login y obtención de token JWT
- `GET /api/users` — Listar usuarios (solo admin, paginación opcional)
- `PUT /api/users/:id` — Editar usuario (solo admin)
- `DELETE /api/users/:id` — Eliminar usuario (solo admin)

## Seguridad
- Contraseñas hasheadas con bcrypt
- JWT para autenticación
- CORS habilitado

## Base de datos
Tabla `users`:
- id (INT, PK, AI)
- name (VARCHAR)
- email (VARCHAR, único)
- password (VARCHAR)
- type (ENUM: 'admin', 'vendedor')

## Instalación
1. Instala dependencias:
   ```sh
   npm install
   ```
2. Configura la base de datos MySQL y ajusta credenciales en `db.js`.
3. Ejecuta la API:
   ```sh
   npm start
   ```
