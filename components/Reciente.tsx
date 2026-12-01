'use client';
import { useEffect, useState } from 'react';

/** «Acaba de salir» solo los primeros 5 minutos tras el sorteo; después, «Último resultado». */
const ACABA_DE_SALIR_MS = 5 * 60 * 1000;

export function Reciente({ ms, inicial }: { ms: number | null; inicial: number }) {
  const [ahora, setAhora] = useState(inicial);
  useEffect(() => {
    setAhora(Date.now());
    const t = setInterval(() => setAhora(Date.now()), 15000);
    return () => clearInterval(t);
  }, []);
  const reciente = ms !== null && ahora - ms < ACABA_DE_SALIR_MS;
  return <span suppressHydrationWarning>{reciente ? 'Acaba de salir' : 'Último resultado'}</span>;
}
