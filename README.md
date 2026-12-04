# Resultados de loterías y chances de Colombia

Sitio de resultados que se actualiza solo minutos después de cada sorteo, con panel para el celular.

## Qué hace

- **Portada**: lo que ya salió hoy (lo más nuevo primero), lo que falta con cuenta regresiva, loterías de la semana, Baloto, MiLoto, ColorLoto y buscador de números.
- **Una página por sorteo** (`/dorado-noche`) y **una por fecha** (`/dorado-noche/24-de-noviembre-de-2026`), además de `/resultados/ayer` y `/resultados/<fecha>`: es lo que trae visitas desde Google.
- **Robot**: sabe a qué hora juega cada sorteo (`lib/juegos.ts`). Cuando pasa la hora, lo busca en la fuente A (resultadodelaloteria.com) y, si no está, en la B (astroluna.co). Se despierta con las visitas (`/api/hoy`, cada 40 s mientras alguien tiene la página abierta) y con un cron de respaldo (`/api/robot`).
- **Panel** `/admin` (para el celular):
  - **Resultados**: ver los de hoy, escribir o corregir uno a mano (el robot ya no lo pisa), borrar, y «Revisar fuentes ahora».
  - **Imágenes**: 4 espacios de imagen + enlace (encabezado, debajo del encabezado, mitad, final). Las fotos se achican en el celular antes de subir; los GIF se suben tal cual.
  - **Ajustes**: nombre del sitio, barra fija de WhatsApp, código de AdSense (activa los anuncios y `/ads.txt`), correo y cambio de clave.

## En esta PC

```
npm install
npm run dev -- -p 5700
```

La base local es `data/loteria.db` (no se sube). Para llenarla con los últimos 100 resultados de cada juego:

```
npx tsx --env-file-if-exists=.env.local scripts/cargar-historial.ts
```

Otros scripts: `scripts/robot.ts` (una pasada del robot), `scripts/sondear-fuentes.ts` (compara las dos fuentes y los horarios), `scripts/consulta.ts "SELECT …"`.

La clave del panel en esta PC está en `.env.local` (`ADMIN_PASSWORD`).

## Publicar (Hostinger, Web App de Node.js)

El sitio vive entero en el hosting: la app, la base (un archivo SQLite) y el cron del robot.

1. hPanel → Sitios web → Web Apps: app de Node.js (Next.js, Node 22) conectada a este repo de GitHub, rama `main`. Cada push publica solo.
2. Variables de entorno de la app:
   - `DB_PATH=/home/u828844294/domains/loteriasaldia.co/datos/loteria.db` (ruta ABSOLUTA y fuera de la app: un despliegue nuevo no la borra. No usar `~/`: al compilar la casa es `/home/u828844294` y con la app en marcha es `/home/u828844294/domains/loteriasaldia.co`, así que serían dos bases distintas)
   - `NEXT_PUBLIC_SITE_URL=https://loteriasaldia.co`
   - `ADMIN_PASSWORD` (clave inicial del panel) y `CRON_SECRET`
3. Base inicial: el archivo se sube a `domains/loteriasaldia.co/datos/loteria.db` con el administrador de archivos. Para sacar una copia de la base de Turso: `npx tsx --env-file=.env.produccion scripts/bajar-de-produccion.ts data/produccion.db`.
4. Robot: hPanel → Avanzado → Cron jobs, cada 2 minutos: `curl -s https://loteriasaldia.co/api/hoy`. De respaldo, `.github/workflows/robot.yml` visita la misma dirección cada 5 minutos.

Copia de seguridad: descargar `domains/loteriasaldia.co/datos/loteria.db` desde el administrador de archivos.

También funciona en Vercel con Turso (`TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN`): si esas variables existen, la app usa Turso en vez del archivo.
