// El animal del Paisita Noche: sale del Suertudo, que juega con el mismo número a las 6 p. m.
// Fuente A: resultadodelaloteria.com/colombia/suertudo (último resultado + tabla de ~30 sorteos).
import { parse } from 'node-html-parser';
import { leerFechaES } from '../fechas';
import { limpio, soloDigitos, traerHTML } from './comun';
import { RDL_BASE } from './rdl';

export type FilaSuertudo = { fecha: string; numero: string; animal: string; sorteo: string | null };

/** Juegos que llevan animal y de dónde sale (ruta en la fuente A). */
export const ANIMAL_DE: Record<string, string> = { 'paisita-noche': 'suertudo' };

function nombreAnimal(s: string): string | null {
  const t = limpio(s);
  if (!t || /\d/.test(t) || t.length > 20) return null;
  return t[0].toUpperCase() + t.slice(1).toLowerCase();
}

export function leerSuertudo(html: string): FilaSuertudo[] {
  const root = parse(html);
  const out = new Map<string, FilaSuertudo>();

  // Último resultado (arriba)
  const hero = root.querySelector('.result-hero');
  if (hero) {
    const pills = hero.querySelectorAll('.result-meta .pill').map((p) => limpio(p.text));
    const fecha = pills.map(leerFechaES).find(Boolean) ?? null;
    const sorteo = pills.map((p) => /sorteo\s+(\d+)/i.exec(p)?.[1]).find(Boolean) ?? null;
    const numero = soloDigitos(hero.querySelectorAll('.balls .ball').map((b) => b.text).join(''));
    const animal = nombreAnimal(hero.querySelector('.tag-signo')?.text ?? '');
    if (fecha && numero.length === 4 && animal) out.set(fecha, { fecha, numero, animal, sorteo });
  }

  // Tabla «Sorteos más recientes»: # sorteo | fecha | número + animal
  for (const tr of root.querySelectorAll('table tbody tr')) {
    const td = tr.querySelectorAll('td');
    if (td.length < 3) continue;
    const fecha = leerFechaES(limpio(td[1].text));
    const numero = soloDigitos(td[2].querySelector('b')?.text ?? '');
    const animal = nombreAnimal(td[2].querySelector('.res-sfx')?.text ?? '');
    if (!fecha || numero.length !== 4 || !animal || out.has(fecha)) continue;
    out.set(fecha, { fecha, numero, animal, sorteo: soloDigitos(td[0].text) || null });
  }
  return [...out.values()].sort((a, b) => b.fecha.localeCompare(a.fecha));
}

export async function consultarSuertudo(ruta = 'suertudo'): Promise<FilaSuertudo[]> {
  return leerSuertudo(await traerHTML(RDL_BASE + ruta));
}

/** El animal de ese día, solo si el número coincide (así nunca se pega un animal equivocado). */
export function animalPara(lista: FilaSuertudo[], fecha: string, numero: string): string | null {
  const f = lista.find((x) => x.fecha === fecha);
  return f && f.numero === numero ? f.animal : null;
}
