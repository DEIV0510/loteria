import { WhatsApp } from './Iconos';

/**
 * Recuadro «Anuncia aquí» que ocupa un espacio de imagen mientras está vacío.
 * Cuando el dueño sube una imagen en ese lugar, este recuadro desaparece.
 */
export function AnunciaAqui({ url, sobreVerde }: { url: string; sobreVerde?: boolean }) {
  const contenido = (
    <>
      <span className="anuncia-titulo">Anuncia aquí</span>
      <span className="anuncia-sub">Tu marca o tu grupo frente a quienes consultan resultados cada día</span>
      {url && (
        <span className="anuncia-accion">
          <WhatsApp />
          Escríbenos
        </span>
      )}
    </>
  );
  const clase = `anuncia${sobreVerde ? ' sobre-verde' : ''}`;
  return url ? (
    <a className={clase} href={url} target="_blank" rel="noopener">
      {contenido}
    </a>
  ) : (
    <div className={clase}>{contenido}</div>
  );
}
