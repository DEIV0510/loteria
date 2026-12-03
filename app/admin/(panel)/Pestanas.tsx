'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const P = [
  { href: '/admin', texto: 'Inicio' },
  { href: '/admin/resultados', texto: 'Resultados' },
  { href: '/admin/anuncios', texto: 'Anuncios' },
  { href: '/admin/ajustes', texto: 'Ajustes' },
];

export function Pestanas() {
  const ruta = usePathname();
  const activa = (href: string) => (href === '/admin' ? ruta === href : ruta.startsWith(href));
  return (
    <nav className="panel-pestanas" aria-label="Panel">
      {P.map((p) => (
        <Link key={p.href} href={p.href} aria-current={activa(p.href) ? 'page' : undefined}>
          {p.texto}
        </Link>
      ))}
    </nav>
  );
}
