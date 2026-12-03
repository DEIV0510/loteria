'use client';
import { useActionState, useEffect, useRef, useState } from 'react';
import { guardarEspacioAccion } from '../../acciones';
import { enviarSinBorrar } from '../enviar';

const MAX_ANCHO = 1600;

/** Achica la foto en el celular antes de subirla (los GIF se suben tal cual para no perder la animación). */
async function preparar(archivo: File): Promise<{ archivo: File; ancho: number; alto: number }> {
  const url = URL.createObjectURL(archivo);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const ancho = img.naturalWidth;
    const alto = img.naturalHeight;
    if (archivo.type === 'image/gif' || (ancho <= MAX_ANCHO && archivo.size < 400_000 && archivo.type === 'image/webp')) {
      return { archivo, ancho, alto };
    }
    const escala = Math.min(1, MAX_ANCHO / ancho);
    const w = Math.round(ancho * escala);
    const h = Math.round(alto * escala);
    const lienzo = document.createElement('canvas');
    lienzo.width = w;
    lienzo.height = h;
    lienzo.getContext('2d')!.drawImage(img, 0, 0, w, h);
    const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, 'image/webp', 0.86));
    if (!blob) return { archivo, ancho, alto };
    return { archivo: new File([blob], 'imagen.webp', { type: 'image/webp' }), ancho: w, alto: h };
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function FormEspacio(p: {
  id: string;
  posicion: string;
  formato: string;
  formatos: { id: string; nombre: string; ayuda: string }[];
  posiciones: { id: string; nombre: string; ayuda: string }[];
  imagen: string | null;
  enlace: string;
  texto: string;
  activo: boolean;
}) {
  const [estado, accion, cargando] = useActionState(guardarEspacioAccion, null);
  const [vista, setVista] = useState<string | null>(p.imagen ? `/api/medios/${p.imagen}` : null);
  const [preparando, setPreparando] = useState(false);
  const [quitar, setQuitar] = useState(false);
  const [pos, setPos] = useState(p.posicion);
  const [fmt, setFmt] = useState(p.formato);
  const ayudaFmt = p.formatos.find((x) => x.id === fmt)?.ayuda;
  const ayudaPos = p.posiciones.find((x) => x.id === pos)?.ayuda;
  const entrada = useRef<HTMLInputElement>(null);
  const ancho = useRef<HTMLInputElement>(null);
  const alto = useRef<HTMLInputElement>(null);

  // Ya guardada: la foto queda en el servidor y no se vuelve a subir en el próximo «Guardar».
  useEffect(() => {
    if (estado?.ok && entrada.current) entrada.current.value = '';
  }, [estado]);

  async function alElegir(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setPreparando(true);
    try {
      const listo = await preparar(f);
      const dt = new DataTransfer();
      dt.items.add(listo.archivo);
      if (entrada.current) entrada.current.files = dt.files;
      if (ancho.current) ancho.current.value = String(listo.ancho);
      if (alto.current) alto.current.value = String(listo.alto);
      setVista(URL.createObjectURL(listo.archivo));
      setQuitar(false);
    } catch {
      setVista(URL.createObjectURL(f));
    } finally {
      setPreparando(false);
    }
  }

  return (
    <form onSubmit={enviarSinBorrar(accion)} className="anuncio-editor">
      <input type="hidden" name="id" value={p.id} />
      <input type="hidden" name="ancho" ref={ancho} />
      <input type="hidden" name="alto" ref={alto} />
      <input type="hidden" name="quitar" value={quitar ? '1' : '0'} />
      <div className={`vista-previa formato-${fmt}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {vista && !quitar ? <img src={vista} alt="" /> : <span>Sin imagen</span>}
      </div>

      <div className="acciones">
        <label className="subir" style={{ flex: 1 }}>
          {preparando ? 'Preparando…' : vista && !quitar ? 'Cambiar imagen' : 'Subir imagen'}
          <input ref={entrada} type="file" name="imagen" accept="image/jpeg,image/png,image/webp,image/gif" onChange={alElegir} />
        </label>
        {vista && !quitar && (
          <button
            type="button"
            className="boton claro"
            onClick={() => {
              setQuitar(true);
              if (entrada.current) entrada.current.value = '';
            }}
          >
            Quitar
          </button>
        )}
      </div>

      <div className="campo">
        <label htmlFor={`pos-${p.id}`}>Dónde va</label>
        <select id={`pos-${p.id}`} name="posicion" value={pos} onChange={(e) => setPos(e.target.value)}>
          {p.posiciones.map((x) => (
            <option key={x.id} value={x.id}>
              {x.nombre}
            </option>
          ))}
        </select>
        {ayudaPos && <span className="ayuda">{ayudaPos}</span>}
      </div>
      <div className="campo">
        <label htmlFor={`fmt-${p.id}`}>Formato</label>
        <select id={`fmt-${p.id}`} name="formato" value={fmt} onChange={(e) => setFmt(e.target.value)}>
          {p.formatos.map((x) => (
            <option key={x.id} value={x.id}>
              {x.nombre}
            </option>
          ))}
        </select>
        {ayudaFmt && <span className="ayuda">{ayudaFmt}</span>}
      </div>
      <div className="campo">
        <label htmlFor={`enlace-${p.id}`}>Enlace al tocar la imagen</label>
        <input id={`enlace-${p.id}`} type="url" name="enlace" defaultValue={p.enlace} placeholder="https://chat.whatsapp.com/…" inputMode="url" autoComplete="off" />
      </div>
      <div className="campo">
        <label htmlFor={`texto-${p.id}`}>Descripción corta (opcional)</label>
        <input id={`texto-${p.id}`} type="text" name="texto" defaultValue={p.texto} placeholder="Grupo de resultados en WhatsApp" maxLength={140} />
      </div>
      <label className="interruptor">
        Mostrar en la página
        <input type="checkbox" name="activo" defaultChecked={p.activo} key={String(p.activo)} />
      </label>

      {estado && <p className={`mensaje${estado.ok ? '' : ' error'}`}>{estado.msg}</p>}
      <div className="acciones">
        <button className="boton" type="submit" disabled={cargando || preparando}>
          {cargando ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}
