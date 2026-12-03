'use client';
import { startTransition, type FormEvent } from 'react';

/**
 * Envía el formulario sin que React lo vacíe al terminar. Con `action={…}` React borra
 * todos los campos después de cada envío: si el panel respondía con un error (falta el
 * enlace, número incompleto…), se perdía lo escrito y hasta la foto elegida, aunque la
 * vista previa la siguiera mostrando.
 */
export function enviarSinBorrar(despachar: (datos: FormData) => void) {
  return (e: FormEvent<HTMLFormElement>) => {
    const boton = (e.nativeEvent as SubmitEvent).submitter;
    e.preventDefault();
    const datos = new FormData(e.currentTarget, boton);
    startTransition(() => despachar(datos));
  };
}
