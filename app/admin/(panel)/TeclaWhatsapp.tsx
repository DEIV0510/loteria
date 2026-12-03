'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { alternarWhatsappAccion } from '../acciones';

/** Botón fijo de WhatsApp: se enciende o apaga con un toque desde el inicio del panel. */
export function TeclaWhatsapp({ activo, tieneEnlace }: { activo: boolean; tieneEnlace: boolean }) {
  const [estado, accion, cargando] = useActionState(alternarWhatsappAccion, null);
  return (
    <div className="tecla">
      <span className="tecla-titulo">Botón de WhatsApp</span>
      <span className={`tecla-estado ${activo ? 'si' : 'no'}`}>{activo ? 'Encendido' : 'Apagado'}</span>
      {estado && !estado.ok ? (
        <span className="tecla-sub error">{estado.msg}</span>
      ) : (
        <span className="tecla-sub">{tieneEnlace ? 'Barra fija abajo de la página' : 'Falta el enlace del grupo'}</span>
      )}
      <div className="tecla-botones">
        <form action={accion}>
          <button type="submit" className={`boton${activo ? ' claro' : ''}`} disabled={cargando}>
            {cargando ? '…' : activo ? 'Apagar' : 'Encender'}
          </button>
        </form>
        <Link href="/admin/ajustes#whatsapp" className="boton claro">
          Editar
        </Link>
      </div>
    </div>
  );
}
