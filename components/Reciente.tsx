'use client';
import { useAhora } from '@/lib/cliente';

/** «Acaba de salir» solo los primeros 5 minutos tras el sorteo; después, «Último resultado». */
const ACABA_DE_SALIR_MS = 5 * 60 * 1000;

export function Reciente({ ms, inicial }: { ms: number | null; inicial: number }) {
  const ahora = useAhora(inicial, 15000);
  const reciente = ms !== null && ahora - ms < ACABA_DE_SALIR_MS;
  return <span suppressHydrationWarning>{reciente ? 'Acaba de salir' : 'Último resultado'}</span>;
}
