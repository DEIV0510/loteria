import type { Juego } from '@/lib/tipos';

// Logos oficiales (tomados de la página de cada lotería el 28-nov-2026), en public/logos/<slug>.webp.
// La Cruz Roja sale de la fuente A (su página oficial no responde). Para añadir uno, basta con poner el archivo y su slug aquí.
const CON_LOGO = new Set([
  'loteria-de-cundinamarca',
  'loteria-del-tolima',
  'loteria-de-la-cruz-roja',
  'loteria-del-huila',
  'loteria-de-manizales',
  'loteria-del-meta',
  'loteria-del-valle',
  'loteria-de-bogota',
  'loteria-del-quindio',
  'loteria-de-medellin',
  'loteria-de-risaralda',
  'loteria-de-santander',
  'loteria-de-boyaca',
  'loteria-del-cauca',
  'extra-de-colombia',
]);

/** Logo pequeño de una lotería principal. Los chances no llevan. */
export function LogoLoteria({ juego, clase }: { juego: Juego; clase?: string }) {
  if (juego.tipo !== 'loteria' || !CON_LOGO.has(juego.slug)) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/logos/${juego.slug}.webp`} alt={`Logo ${juego.nombre}`} className={`logo-loteria${clase ? ` ${clase}` : ''}`} loading="lazy" decoding="async" />
  );
}
