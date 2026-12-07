# Proyecto Final · Nimbo

## Portada institucional

**[Nombre de la institución]**  
**[Nombre de la carrera o asignatura]**

### Nimbo — Biblioteca personal de lectura

**Proyecto final:** aplicación web con React, Vite, Laravel y MongoDB  
**Presenta:** [Nombre del alumno/a]  
**Docente:** [Nombre del profesor/a]  
**Grupo:** [Grupo]  
**Lugar y fecha:** [Ciudad, fecha de entrega]

> Antes de entregar, reemplaza los datos entre corchetes y agrega las capturas reales de tu aplicación en la sección de evidencias.

---

## Introducción

Nimbo es una biblioteca personal para registrar y organizar libros. Integra una interfaz de React compilada por Vite con una API propia construida en Laravel. MongoDB almacena los libros; la autenticación y los tokens de Sanctum usan la conexión SQL configurada por Laravel.

El propósito es demostrar navegación entre vistas, formularios con validación en cliente y servidor, autenticación, consumo de API con Fetch, operaciones CRUD, alertas personalizadas y publicación de una versión estática en GitHub Pages conectada a una API desplegada por separado.

## Funcionalidades y vistas

| Ruta de la aplicación | Qué muestra y qué API consume |
| --- | --- |
| `/login` | Inicio de sesión conectado a `POST /api/auth/login`. |
| `/registro` | Registro conectado a `POST /api/auth/register`, con confirmación y validación de contraseña. |
| `/dashboard` | Resumen de libros, autores y géneros; consulta `GET /api/libros`. |
| `/libros` | Colección con búsqueda, filtros y operaciones CRUD mediante la API propia. |
| `/generos` | Agrupa los géneros de la respuesta de `GET /api/libros`. |
| `/autores` | Agrupa autores de la respuesta de `GET /api/libros`. |
| `/perfil` | Vista del usuario autenticado, obtenida con `GET /api/auth/user`. |

Las rutas de biblioteca están protegidas: requieren el token Bearer que devuelve Sanctum al iniciar sesión. Las alertas de éxito y error se muestran dentro de la interfaz, no mediante ventanas del navegador.

### Endpoints de la API

| Método | Endpoint | Acceso | Propósito |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Público | Registrar usuario y emitir token. |
| `POST` | `/api/auth/login` | Público | Validar credenciales y emitir token. |
| `GET` | `/api/auth/user` | Bearer | Obtener el perfil autenticado. |
| `POST` | `/api/auth/logout` | Bearer | Revocar el token actual. |
| `GET` | `/api/libros` | Bearer | Listar la colección. |
| `POST` | `/api/libros` | Bearer | Crear un libro. |
| `GET` | `/api/libros/{id}` | Bearer | Consultar un libro. |
| `PUT` | `/api/libros/{id}` | Bearer | Actualizar un libro. |
| `DELETE` | `/api/libros/{id}` | Bearer | Eliminar un libro. |

MongoDB identifica los documentos mediante `_id`; la API también acepta ese ObjectId como parámetro `{id}`. El frontend normaliza `id` y `_id` en `resources/js/api/client.js`.

Para las peticiones protegidas, Fetch envía `Authorization: Bearer <token>` y `Accept: application/json`. El cliente está en `resources/js/api/client.js`.

## Desarrollo y evidencias

### Capturas para el informe

Guarda imágenes propias de la aplicación y colócalas en una carpeta `capturas/` antes de entregar. En cada imagen se debe ver la pantalla ejecutándose, no solo el editor.

1. **Inicio de sesión:** captura `/login`; explica los campos, los mensajes de validación y la conexión a `POST /api/auth/login`.
2. **Registro:** captura `/registro`; explica la confirmación de contraseña y la validación del correo.
3. **Inicio:** captura `/dashboard` con datos de tu API; describe los indicadores y la colección reciente.
4. **Colección:** captura `/libros`; describe la búsqueda, los filtros, el modal de alta y los controles de edición y eliminación.
5. **Confirmación CRUD:** captura el diálogo de eliminación o el aviso personalizado que aparece al guardar.
6. **Géneros:** captura `/generos` con datos reales y explica cómo se agrupan desde la respuesta de libros.
7. **Autores:** captura `/autores` y explica el filtro por nombre.
8. **Perfil:** captura `/perfil` con el usuario autenticado.
9. **Evidencia técnica:** captura las rutas de Artisan (`php artisan route:list --path=api`) o una petición JSON de la API y explica la autenticación Bearer.

Pie sugerido: **Figura N.** [Descripción de la pantalla y acción demostrada]. *Fuente: elaboración propia.*

## Requisitos previos

- PHP 8.3 o posterior y Composer.
- Node.js 20.19+ (o 22.12+) y npm.
- Extensión PHP `mongodb` habilitada.
- MongoDB local o una instancia de MongoDB Atlas.
- Una base SQL para usuarios y tokens; en desarrollo, Laravel puede usar SQLite.

## Instalación y ejecución local

1. Instala las dependencias de PHP y JavaScript desde la raíz del proyecto:

   ```bash
   composer install
   npm install
   ```

2. Crea el archivo local de variables y genera la clave de Laravel:

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. Configura `.env`. Mantén `DB_CONNECTION=sqlite` para usuarios y tokens, y agrega la conexión MongoDB para libros:

   ```dotenv
   APP_URL=http://localhost:8000
   DB_CONNECTION=sqlite
   DB_DATABASE=/ruta/absoluta/al/proyecto/database/database.sqlite
   MONGODB_URI=mongodb://127.0.0.1:27019
   MONGODB_DATABASE=libros_db
   VITE_API_URL=
   FRONTEND_URL=
   ```

   Si el archivo aún no existe, créalo desde la raíz del proyecto con `touch database/database.sqlite`. En el entorno local de este proyecto, MongoDB de desarrollo escucha en el puerto `27019` y solo acepta conexiones de `127.0.0.1`; en esta máquina quedó habilitado como servicio del usuario `nimbo-mongodb`. En otro equipo, crea el directorio de datos y arráncalo ligado solo a localhost con `mkdir -p "$HOME/.local/share/nimbo-mongodb"` y `mongod --dbpath "$HOME/.local/share/nimbo-mongodb" --bind_ip 127.0.0.1 --port 27019 --fork --logpath "$HOME/.local/share/nimbo-mongodb/mongod.log"`. No expongas una instancia local sin autenticación a la red. No subas `.env`, contraseñas, cadenas de conexión ni tokens al repositorio.

4. Ejecuta las migraciones y arranca Laravel y Vite en terminales separadas:

   ```bash
   php artisan migrate
   php artisan serve
   ```

   ```bash
   npm run dev
   ```

5. Abre `http://localhost:8000`, registra un usuario y agrega libros desde **Mi colección**. Para revisar las rutas: `php artisan route:list --path=api`.

Si la migración de MongoDB falla, revisa que el servidor esté accesible, que `MONGODB_URI` y `MONGODB_DATABASE` sean correctos y que `php -m` incluya `mongodb`.

## Construcción y despliegue

### Compilación Laravel + Vite

La aplicación completa puede servirse desde un despliegue Laravel con almacenamiento SQL persistente y MongoDB accesible. Genera los assets de producción con:

```bash
npm run build
```

Configura en el hosting `APP_ENV=production`, `APP_DEBUG=false`, una clave `APP_KEY` segura, la URL pública de Laravel, la conexión SQL y los secretos de MongoDB. Ejecuta las migraciones durante el despliegue. No publiques credenciales en GitHub.

### GitHub y GitHub Pages

GitHub Pages solo aloja archivos estáticos: **no ejecuta Laravel ni MongoDB**. Por eso se necesita desplegar la API Laravel y MongoDB por separado antes de habilitar la página.

1. Crea un repositorio en GitHub y sube este proyecto.
2. Despliega Laravel en un proveedor que permita PHP 8.3, una conexión MongoDB y almacenamiento SQL persistente. Configura allí `APP_KEY`, `APP_URL`, `MONGODB_URI`, `MONGODB_DATABASE` y las variables de producción de SQL. Usa MongoDB Atlas o un proveedor administrado para MongoDB.
3. En **Settings → Secrets and variables → Actions → Variables**, agrega `VITE_API_URL` con el origen público de Laravel, por ejemplo `https://api.ejemplo.com` (sin `/api` al final).
4. En las variables del backend, configura `FRONTEND_URL` con el origen de GitHub Pages, por ejemplo `https://usuario.github.io` (sin `/nombre-repositorio`, porque CORS compara el origen y no la ruta). Así CORS permite el Fetch desde ese sitio.
5. Integra los cambios en la rama `main`. El flujo `.github/workflows/deploy-pages.yml` instala dependencias, compila React y publica `dist` en GitHub Pages.
6. En GitHub, abre **Settings → Pages** y selecciona GitHub Actions como fuente si aún no está seleccionado. Revisa la ejecución del flujo en **Actions**; GitHub mostrará la URL publicada al terminar.
7. Abre la página publicada, registra una cuenta de prueba y valida login, navegación y operaciones CRUD. Si la página abre pero la API falla, revisa `VITE_API_URL`, `FRONTEND_URL`, CORS y que Laravel sea accesible por HTTPS.

El flujo de Pages selecciona `HashRouter` para que las rutas funcionen en un hosting estático. Para el despliegue Laravel local o productivo se utiliza `BrowserRouter`.

## Validación del proyecto

Ejecuta las pruebas de API y comprueba la compilación:

```bash
php artisan test --compact
npm run build
VITE_GITHUB_PAGES=true VITE_API_URL=https://api.ejemplo.com npm run build:pages
```

Las pruebas comprueban validación de registro e inicio de sesión, acceso protegido y respuesta del SPA. Las operaciones CRUD completas deben verificarse además con MongoDB disponible desde la interfaz.

## Conclusión

Nimbo integra las tecnologías solicitadas en una aplicación funcional: React y Vite construyen la interfaz; Fetch consume endpoints propios de Laravel; Sanctum protege las rutas de usuario; y MongoDB persiste la colección de libros. El diseño separa la autenticación, el panel, la colección, los géneros, los autores y el perfil en vistas navegables. La publicación estática de GitHub Pages se conecta a un backend Laravel independiente, lo que permite conservar la API y la base de datos fuera del hosting estático.
