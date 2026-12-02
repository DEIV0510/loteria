'use client';
import { useEffect, useState } from 'react';

/**
 * Espacio de anuncio libre. Los visitantes NO ven nada aquí.
 * Solo el dueño (que entró al panel en este celular o computador) ve un aviso
 * para saber dónde puede poner una imagen. Cuando sube una, sale la imagen y este aviso no.
 */
export function AnunciaAqui({ sobreVerde }: { sobreVerde?: boolean }) {
  const [dueno, setDueno] = useState(false);
  useEffect(() => {
    setDueno(document.cookie.split('; ').includes('dueno=1'));
  }, []);
  if (!dueno) return null;
  return (
    <div className="espacio-hero bajo">
      <a className={`anuncia${sobreVerde ? ' sobre-verde' : ''}`} href="/admin/espacios">
        <span className="anuncia-titulo">Espacio para anuncio</span>
        <span className="anuncia-sub">Solo tú ves este aviso. Los visitantes no ven nada aquí hasta que subas una imagen.</span>
        <span className="anuncia-accion">Subir imagen</span>
      </a>
    </div>
  );
}
