# Chivo Pets - Proyecto MERN

## Que incluye

- Frontend en React con Vite.
- Estilos con Bootstrap y CSS propio.
- Backend en Node.js, Express y Mongoose.
- CRUD conectado para estudiantes y tareas.
- Subida de archivo de referencia en tareas desde la computadora.
- Selects para prioridad, estado, ano y seccion.
- Login y registro sencillo.
- 10 estudiantes y 10 tareas iniciales. Si MongoDB esta disponible se insertan cuando las colecciones estan vacias; si no, se usan desde memoria.

## Como ejecutar

1. Descomprimir el ZIP.
2. Abrir una terminal en `backend` y ejecutar:

```bash
npm run dev
```

3. Abrir otra terminal en `frontend/chivo-pets` y ejecutar:

```bash
npm run dev
```

4. Entrar al frontend en:

```txt
http://localhost:5173
```

## Usuario de prueba

```txt
Correo: daniel@ricaldone.edu.sv
Contrasena: 123456
```

## Estructura principal

```txt
backend/
  app.js
  index.js
  database.js
  src/controllers/
  src/models/
  src/routes/

frontend/chivo-pets/
  src/components/
  src/pages/
  src/services/api.js
  src/index.css
```

## Nota

Si tienes MongoDB activo, el backend guardara datos en la base `ChivoPets`. Si no tienes MongoDB abierto, el backend usa datos temporales en memoria para que frontend y backend sigan funcionando.
