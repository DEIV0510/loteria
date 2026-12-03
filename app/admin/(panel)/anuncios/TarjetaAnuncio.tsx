'use client';
import { useActionState, useEffect, useRef, useState } from 'react';
import { alternarEspacioAccion } from '../../acciones';
import { FormEspacio } from './FormEspacio';

type Opcion = { id: string; nombre: string; ayuda: string };

/** Una imagen con enlace: resumen, botón de encender/apagar y su formulario al tocar «Editar». */
export function TarjetaAnuncio(p: {
  id: string;
  numero: number;
  posicion: string;
  lugar: string;
  formato: string;
  imagen: string | null;
  enlace: string;
  texto: string;
  activo: boolean;
  abrir: boolean;
  formatos: Opcion[];
  posiciones: Opcion[];
}) {
  const [abierto, setAbierto] = useState(p.abrir);
  const [estado, accion, cargando] = useActionState(alternarEspacioAccion, null);
  const caja = useRef<HTMLElement>(null);

  useEffect(() => {
    if (p.abrir) caja.current?.scrollIntoView({ block: 'start' });
  }, [p.abrir]);

  const listo = !!(p.imagen && p.enlace);
  const visible = p.activo && listo;
  const situacion = visible ? 'Se ve en la página' : !p.imagen ? 'Sin imagen' : !p.enlace ? 'Falta el enlace' : 'Apagada';

  return (
    <section ref={caja} id={p.id} className={`caja anuncio${visible ? ' encendido' : ''}`}>
      <div className="anuncio-fila">
        <div className={`anuncio-mini formato-${p.formato}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {p.imagen ? <img src={`/api/medios/${p.imagen}`} alt="" /> : <span>Sin imagen</span>}
        </div>
        <div className="anuncio-datos">
          <b>Imagen {p.numero}</b>
          <span>{p.lugar}</span>
          <span className={`anuncio-estado ${visible ? 'si' : 'no'}`}>{situacion}</span>
        </div>
      </div>

      <div className="acciones">
        {listo && (
          <form action={accion} style={{ flex: 1, display: 'flex' }}>
            <input type="hidden" name="id" value={p.id} />
            <button type="submit" className={`boton${visible ? ' claro' : ''}`} style={{ flex: 1 }} disabled={cargando}>
              {cargando ? '…' : p.activo ? 'Apagar' : 'Encender'}
            </button>
          </form>
        )}
        <button
          type="button"
          className={`boton${listo || abierto ? ' claro' : ''}`}
          style={{ flex: 1 }}
          onClick={() => setAbierto((x) => !x)}
          aria-expanded={abierto}
        >
          {abierto ? 'Cerrar' : listo ? 'Editar' : p.imagen ? 'Poner el enlace' : 'Subir imagen'}
        </button>
      </div>
      {estado && <p className={`mensaje${estado.ok ? '' : ' error'}`}>{estado.msg}</p>}

      {abierto && (
        <FormEspacio
          id={p.id}
          posicion={p.posicion}
          formato={p.formato}
          formatos={p.formatos}
          posiciones={p.posiciones}
          imagen={p.imagen}
          enlace={p.enlace}
          texto={p.texto}
          activo={p.activo || p.abrir}
        />
      )}
    </section>
  );
}
