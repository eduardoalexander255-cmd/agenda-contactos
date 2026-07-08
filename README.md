# 📇 Agenda de Contactos — Evaluación Sumativa 3

SPA en **React + Vite** para gestionar una agenda de contactos, conectada a una
API REST de **Supabase** mediante `fetch`. Proyecto desarrollado para la
Evaluación Sumativa 3 de Programación Front End (Framework JavaScript).

## Funcionalidades

- Crear, editar y eliminar contactos (nombre y apellido).
- Agregar o quitar datos de contacto (teléfono, correo o dirección) asociados
  a un contacto, cada uno con un tipo: **Personal**, **Trabajo** o **Casa**.
- Validación de campos según las restricciones de la base de datos
  (obligatoriedad, formato de correo/teléfono, tipos permitidos).
- Manejo de errores de red y de la API mostrados en pantalla.
- Desarrollo 100% basado en componentes React.
- Carga de datos desde la API con `fetch` (`src/api/contactosApi.js`).

## Modelo de datos

Replica el modelo relacional entregado en el enunciado:

- **contacto** (`id_contacto`, `nombre`, `apellido`)
- **dato_contacto** (`id_dato_contacto`, `id_contacto` → FK, `tipo`, `correo`,
  `telefono`, `direccion`)

El script para crearlo está en [`sql/schema.sql`](./sql/schema.sql).

## 1. Configurar el backend en Supabase

1. Crea un proyecto gratuito en [supabase.com](https://supabase.com).
2. Ve a **SQL Editor → New query**, pega el contenido de `sql/schema.sql` y
   ejecútalo. Esto crea las tablas `contacto` y `dato_contacto` con sus
   restricciones y políticas de acceso.
3. Ve a **Project Settings → API** y copia:
   - **Project URL**
   - **anon public key**

## 2. Configurar el proyecto localmente

```bash
# Instalar dependencias
npm install

# Crear el archivo de variables de entorno
cp .env.example .env
```

Edita `.env` y pega tus datos de Supabase:

```
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=TU_CLAVE_ANONIMA_PUBLICA
```

## 3. Ejecutar en desarrollo

```bash
npm run dev
```

Abre la URL que muestra la terminal (por defecto `http://localhost:5173`).

## 4. Compilar para producción

```bash
npm run build
npm run preview   # para probar el build localmente
```

## Estructura del proyecto

```
src/
  api/
    config.js            # Lectura de variables de entorno
    contactosApi.js       # CRUD contra la API REST de Supabase (fetch)
  components/
    ContactList.jsx        # Listado y búsqueda de contactos
    ContactForm.jsx         # Modal para crear/editar un contacto
    ContactDetail.jsx        # Panel de detalle + datos de contacto
    DatoContactoForm.jsx      # Formulario para agregar un dato de contacto
    DatoContactoItem.jsx       # Fila de un dato de contacto
    Badge.jsx                   # Etiqueta de tipo (Personal/Trabajo/Casa)
    ConfirmDialog.jsx            # Confirmación antes de eliminar
    ErrorBanner.jsx                # Banner de errores
  utils/
    validaciones.js         # Reglas de validación de formularios
  App.jsx                    # Orquesta el estado global de la app
sql/
  schema.sql                  # DDL de la base de datos
```

## Subir a GitHub

```bash
git init
git add .
git commit -m "Agenda de contactos - Evaluación Sumativa 3"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/agenda-contactos.git
git push -u origin main
```

> El archivo `.env` está en `.gitignore` y no se sube al repositorio.
> Quien clone el proyecto debe crear su propio `.env` con `.env.example` como
> referencia.
