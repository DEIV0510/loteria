'use client';
import Link from 'next/link';
import { useDueno } from '@/lib/cliente';

/**
 * Espacio de anuncio libre. Los visitantes NO ven nada aquí.
 * Solo el dueño (que entró al panel en este celular o computador) ve un aviso
 * para saber dónde puede poner una imagen. Cuando sube una, sale la imagen y este aviso no.
 */
export function AnunciaAqui({ lugar, sobreVerde }: { lugar: string; sobreVerde?: boolean }) {
  const dueno = useDueno();
  if (!dueno) return null;
  return (
    <div className="espacio-hero bajo">
      <Link className={`anuncia${sobreVerde ? ' sobre-verde' : ''}`} href={`/admin/anuncios?lugar=${lugar}`}>
        <span className="anuncia-titulo">Espacio para anuncio</span>
        <span className="anuncia-sub">Solo tú ves este aviso. Los visitantes no ven nada aquí hasta que subas una imagen.</span>
        <span className="anuncia-accion">Subir imagen</span>
      </Link>
    </div>
  );
}
