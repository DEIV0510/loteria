// Dirección pública del sitio (canónica, sitemap, robots).
// En Vercel se toma sola del dominio de producción del proyecto: si mañana se conecta
// un dominio propio o se renombra el .vercel.app, todo sigue apuntando al correcto
// sin tocar variables. Fuera de Vercel manda NEXT_PUBLIC_SITE_URL.
export function urlSitio(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const base = vercel ? `https://${vercel}` : (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');
  return base.replace(/\/$/, '');
}
