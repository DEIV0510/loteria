'use client';
import Link from 'next/link';
import { useDueno } from '@/lib/cliente';

/** Franja delgada arriba de la página que solo ve el dueño: atajos al panel. */
export function BarraDueno() {
  const dueno = useDueno();
  if (!dueno) return null;
  return (
    <div className="barra-dueno">
      <div className="contenedor">
        <span>Administrador</span>
        <nav aria-label="Panel">
          <Link href="/admin">Panel</Link>
          <Link href="/admin/resultados">Resultados</Link>
          <Link href="/admin/anuncios">Anuncios</Link>
        </nav>
      </div>
    </div>
  );
}
