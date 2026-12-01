// Pone el animal (del Suertudo) a los sorteos del Paisita Noche que no lo tienen.
// Solo lo pone si la fecha Y el número coinciden. Nunca cambia un animal que ya esté.
// Uso: npx tsx [--env-file=.env.produccion] scripts/completar-animales.ts [--ver]
import { filas, q } from '../lib/db';
import { animalPara, consultarSuertudo } from '../lib/fuentes/suertudo';

async function main() {
  const lista = await consultarSuertudo();
  console.log(`Suertudo: ${lista.length} sorteos (${lista.at(-1)?.fecha} a ${lista[0]?.fecha})`);
  console.log('Animales vistos:', [...new Set(lista.map((x) => x.animal))].join(', '));
  if (process.argv.includes('--ver')) {
    console.table(lista.slice(0, 8));
    process.exit(0);
  }
  const sin = await filas<{ fecha: string; numero: string }>(
    "SELECT fecha, numero FROM resultados WHERE juego = 'paisita-noche' AND animal IS NULL ORDER BY fecha DESC LIMIT 60",
  );
  let puestos = 0;
  let distintos = 0;
  for (const r of sin) {
    const a = animalPara(lista, String(r.fecha), String(r.numero));
    if (a) {
      await q("UPDATE resultados SET animal = ? WHERE juego = 'paisita-noche' AND fecha = ? AND animal IS NULL", [a, r.fecha]);
      puestos++;
    } else if (lista.some((x) => x.fecha === r.fecha)) {
      distintos++;
      console.log(`  ${r.fecha}: el Paisita dice ${r.numero} y el Suertudo ${lista.find((x) => x.fecha === r.fecha)!.numero} → no se pone`);
    }
  }
  console.log(`Animales puestos: ${puestos} · números que no coinciden: ${distintos}`);
  process.exit(0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
