# Componentes y secciones utilizadas

## Frontend React + Bootstrap

- `AuthLayout`: plantilla visual para iniciar sesion, registro y recuperacion. Divide la pantalla en panel azul con insignia y formulario.
- `Input`: campo reutilizable basado en `form-control` de Bootstrap. Se usa para textos, correos, contrasenas, fechas y textarea.
- `Button`: boton reutilizable con clases `btn` de Bootstrap y soporte opcional para iconos.
- `AppShell`: estructura principal del dashboard. Contiene sidebar, navegacion entre Dashboard, Alumnos y Tareas, y boton de cerrar sesion.
- `Card`: contenedor visual simple para tarjetas del dashboard, estudiantes y tareas.
- `StatCard`: tarjetas resumen de la vista Dashboard.
- `StudentModal`: modal para crear o editar estudiantes. Usa nombres, apellidos, correo, codigo estudiantil y selects para ano y seccion.
- `TaskModal`: modal para crear o editar tareas. Usa titulo, descripcion, materia, fecha limite, select de estado, select de prioridad y subida real de archivo.

## Paginas

- `Login`: consume `POST /api/auth/login` y guarda el token en `localStorage`.
- `Register`: consume `POST /api/auth/register` y entra al dashboard al crear la cuenta.
- `Dashboard`: consume `GET/POST/PUT/DELETE /api/students` y `GET/POST/PUT/DELETE /api/tasks`; tambien convierte el archivo elegido a base64 para enviarlo al backend.
- `RecoveryPassword`, `PasswordCode`, `NewPassword`: pantallas visuales simplificadas para parecerse al flujo de la imagen.

## Backend MERN

- `app.js`: configura Express, CORS, JSON y monta las rutas.
- `database.js`: intenta conectar MongoDB. Si Mongo no esta disponible, activa datos en memoria para que la demo funcione.
- `models/user.js`: usuario de autenticacion.
- `models/student.js`: estudiante.
- `models/task.js`: tarea.
- `controllers/authController.js`: login y registro.
- `controllers/studentController.js`: CRUD de estudiantes.
- `controllers/taskController.js`: CRUD de tareas.
- `routes/auth.js`, `routes/students.js`, `routes/tasks.js`: endpoints REST usados por React.

## Endpoints principales

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/students`
- `POST /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`
