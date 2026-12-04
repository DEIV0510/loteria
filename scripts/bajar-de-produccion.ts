// Copia TODA la base de producción (Turso) a un archivo SQLite nuevo, listo para subir al hosting.
// Incluye resultados, ajustes, anuncios con sus imágenes y la clave del panel.
// Uso: npx tsx --env-file=.env.produccion scripts/bajar-de-produccion.ts data/produccion.db
import { existsSync, rmSync } from 'node:fs';
import { createClient, type InStatement } from '@libsql/client';

const TABLAS = ['resultados', 'revisiones', 'ajustes', 'espacios', 'medios', 'bitacora'];

async function main() {
  const destino = process.argv[2] ?? 'data/produccion.db';
  const url = process.env.TURSO_DATABASE_URL;
  if (!url) throw new Error('Falta TURSO_DATABASE_URL (usa --env-file=.env.produccion)');
  const remota = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });

  for (const extra of ['', '-wal', '-shm']) if (existsSync(destino + extra)) rmSync(destino + extra);
  // db() crea el esquema completo (con las columnas nuevas) en el archivo de destino.
  delete process.env.TURSO_DATABASE_URL;
  process.env.DB_PATH = destino;
  const { db } = await import('../lib/db');
  const local = await db();

  for (const t of TABLAS) {
    const { rows, columns } = await remota.execute(`SELECT * FROM ${t}`);
    if (rows.length) {
      const sql = `INSERT OR REPLACE INTO ${t} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`;
      for (let i = 0; i < rows.length; i += 300) {
        const lote: InStatement[] = rows.slice(i, i + 300).map((r) => ({
          sql,
          args: columns.map((c) => {
            const v = r[c];
            if (v === undefined) return null;
            return v instanceof ArrayBuffer ? new Uint8Array(v) : v;
          }) as never,
        }));
        await local.batch(lote, 'write');
      }
    }
    const n = await local.execute(`SELECT COUNT(*) AS n FROM ${t}`);
    console.log(`${t}: ${rows.length} en producción → ${n.rows[0].n} en el archivo`);
  }

  // Un solo archivo, sin -wal ni -shm, para subirlo tal cual.
  await local.execute('PRAGMA wal_checkpoint(TRUNCATE)');
  await local.execute('PRAGMA journal_mode = DELETE');
  local.close();
  remota.close();
  console.log(`Listo: ${destino}`);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
