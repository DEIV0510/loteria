'use client';
import { useEffect, useState } from 'react';
import { fechaLarga, hoyISO, mayus } from '@/lib/fechas';

/**
 * «Jugó el martes 1 de diciembre…» solo cuando el sorteo es de un día anterior.
 * Si es de hoy: «Martes 1 de diciembre…» (el día no ha terminado).
 * Se decide en el navegador para que la página guardada en caché no se quede atrás a medianoche.
 */
export function FechaJugo({ fecha, hora, hoyServidor }: { fecha: string; hora: string | null; hoyServidor: string }) {
  const [hoy, setHoy] = useState(hoyServidor);
  useEffect(() => {
    setHoy(hoyISO());
  }, []);
  const larga = fechaLarga(fecha);
  const texto = fecha < hoy ? `Jugó el ${larga}` : mayus(larga);
  return (
    <span className="resultado-fecha" suppressHydrationWarning>
      {texto}
      {hora && ` · ${hora}`}
    </span>
  );
}
