'use client';
import { useActionState, useEffect, useRef } from 'react';
import type { Ajustes } from '@/lib/ajustes';
import {
  cambiarClaveAccion,
  guardarAdsenseAccion,
  guardarPremiosAccion,
  guardarSitioAccion,
  guardarWhatsappAccion,
  type Estado,
} from '../../acciones';
import { enviarSinBorrar } from '../enviar';

function Aviso({ estado }: { estado: Estado }) {
  if (!estado) return null;
  return (
    <p className={`mensaje${estado.ok ? '' : ' error'}`} role="status">
      {estado.msg}
    </p>
  );
}

export function FormSitio({ a }: { a: Ajustes }) {
  const [estado, accion, cargando] = useActionState(guardarSitioAccion, null);
  return (
    <form onSubmit={enviarSinBorrar(accion)} className="caja" id="sitio">
      <h2>Nombre y contacto</h2>
      <div className="campo">
        <label htmlFor="nombre">Nombre del sitio</label>
        <input id="nombre" type="text" name="nombre" defaultValue={a.nombre} maxLength={40} required />
      </div>
      <div className="campo">
        <label htmlFor="correo">Correo de contacto y negocios (sale en el pie)</label>
        <input id="correo" type="email" name="correo" defaultValue={a.correo} placeholder="contacto@tusitio.com" />
      </div>
      <Aviso estado={estado} />
      <div className="acciones">
        <button className="boton" type="submit" disabled={cargando}>
          {cargando ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}

export function FormWhatsapp({ a }: { a: Ajustes }) {
  const [estado, accion, cargando] = useActionState(guardarWhatsappAccion, null);
  return (
    <form onSubmit={enviarSinBorrar(accion)} className="caja" id="whatsapp">
      <h2>Botón fijo de WhatsApp</h2>
      <p className="ayuda">Una barra verde abajo de la pantalla, siempre visible, que lleva a tu grupo.</p>
      <div className="campo">
        <label htmlFor="wa">Enlace del grupo</label>
        <input id="wa" type="url" name="whatsappUrl" defaultValue={a.whatsappUrl} placeholder="https://chat.whatsapp.com/…" inputMode="url" autoComplete="off" />
      </div>
      <div className="campo">
        <label htmlFor="wat">Texto del botón</label>
        <input id="wat" type="text" name="whatsappTexto" defaultValue={a.whatsappTexto} maxLength={60} />
      </div>
      <label className="interruptor">
        Mostrar el botón
        <input type="checkbox" name="whatsappActivo" defaultChecked={a.whatsappActivo} key={String(a.whatsappActivo)} />
      </label>
      <Aviso estado={estado} />
      <div className="acciones">
        <button className="boton" type="submit" disabled={cargando}>
          {cargando ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}

export function FormAdsense({ codigo }: { codigo: string }) {
  const [estado, accion, cargando] = useActionState(guardarAdsenseAccion, null);
  return (
    <form onSubmit={enviarSinBorrar(accion)} className="caja">
      <h2>Anuncios de Google (AdSense)</h2>
      <p className="ayuda">
        Cuando Google apruebe el sitio, pega aquí tu código de editor. Los anuncios automáticos y el archivo ads.txt se
        activan solos. Déjalo vacío para quitarlos.
      </p>
      <div className="campo">
        <label htmlFor="ads">Código de editor</label>
        <input id="ads" type="text" name="adsenseCliente" defaultValue={codigo} placeholder="ca-pub-0000000000000000" autoComplete="off" />
      </div>
      <Aviso estado={estado} />
      <div className="acciones">
        <button className="boton" type="submit" disabled={cargando}>
          {cargando ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </form>
  );
}

export function FormClave() {
  const [estado, accion, cargando] = useActionState(cambiarClaveAccion, null);
  const formulario = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (estado?.ok) formulario.current?.reset();
  }, [estado]);
  return (
    <form ref={formulario} onSubmit={enviarSinBorrar(accion)} className="caja" id="clave">
      <h2>Cambiar clave</h2>
      <div className="campo">
        <label htmlFor="actual">Clave actual</label>
        <input id="actual" type="password" name="actual" autoComplete="current-password" required />
      </div>
      <div className="campo">
        <label htmlFor="nueva">Clave nueva (mínimo 8 caracteres)</label>
        <input id="nueva" type="password" name="nueva" autoComplete="new-password" minLength={8} required />
      </div>
      <div className="campo">
        <label htmlFor="repetir">Repite la clave nueva</label>
        <input id="repetir" type="password" name="repetir" autoComplete="new-password" minLength={8} required />
      </div>
      <Aviso estado={estado} />
      <div className="acciones">
        <button className="boton claro" type="submit" disabled={cargando}>
          {cargando ? 'Cambiando…' : 'Cambiar clave'}
        </button>
      </div>
    </form>
  );
}

export function FormPremios({ loterias }: { loterias: { slug: string; nombre: string; millones: number | null }[] }) {
  const [estado, accion, cargando] = useActionState(guardarPremiosAccion, null);
  return (
    <form onSubmit={enviarSinBorrar(accion)} className="caja" id="premios">
      <h2>Premio mayor de cada lotería</h2>
      <p className="ayuda">En millones de pesos. Sale debajo del sorteo y la serie. Déjalo vacío para no mostrarlo.</p>
      {loterias.map((l) => (
        <div key={l.slug} className="campo" style={{ gridTemplateColumns: '1fr 130px', alignItems: 'center' }}>
          <label htmlFor={`premio-${l.slug}`}>{l.nombre}</label>
          <input
            id={`premio-${l.slug}`}
            name={`premio-${l.slug}`}
            inputMode="numeric"
            defaultValue={l.millones ?? ''}
            placeholder="millones"
            autoComplete="off"
          />
        </div>
      ))}
      <Aviso estado={estado} />
      <div className="acciones">
        <button className="boton" type="submit" disabled={cargando}>
          {cargando ? 'Guardando…' : 'Guardar premios'}
        </button>
      </div>
    </form>
  );
}
