'use client';
import { useEffect } from 'react';

/**
 * Cada vez que el dueño abre el panel, este navegador queda marcado como «del dueño»
 * (cookie `dueno=1`, sin ningún permiso). Así la página le muestra la franja de
 * administrador y los espacios libres, aunque haya entrado antes de que existiera la marca.
 */
export function MarcarDueno() {
  useEffect(() => {
    const seguro = location.protocol === 'https:' ? '; secure' : '';
    document.cookie = `dueno=1; path=/; max-age=${60 * 60 * 24 * 30}; samesite=lax${seguro}`;
  }, []);
  return null;
}
