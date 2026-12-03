'use client';
// Datos que solo conoce el navegador (la hora real y si quien mira es el dueño).
// La página llega de la caché con la hora del servidor; al abrirse en el navegador
// se corrige sola sin parpadeos de hidratación.
import { useSyncExternalStore } from 'react';

type Pulso = {
  ahora: number;
  oyentes: Set<() => void>;
  t: ReturnType<typeof setInterval> | null;
  suscribir: (avisar: () => void) => () => void;
  leer: () => number;
};

const pulsos = new Map<number, Pulso>();

function pulso(cada: number): Pulso {
  const hay = pulsos.get(cada);
  if (hay) return hay;
  const p: Pulso = {
    ahora: 0,
    oyentes: new Set(),
    t: null,
    suscribir(avisar) {
      p.oyentes.add(avisar);
      if (!p.t) {
        p.t = setInterval(() => {
          p.ahora = Date.now();
          p.oyentes.forEach((f) => f());
        }, cada);
      }
      return () => {
        p.oyentes.delete(avisar);
        if (!p.oyentes.size && p.t) {
          clearInterval(p.t);
          p.t = null;
          p.ahora = 0;
        }
      };
    },
    leer() {
      if (!p.ahora) p.ahora = Date.now();
      return p.ahora;
    },
  };
  pulsos.set(cada, p);
  return p;
}

/** La hora del navegador, renovada cada `cada` ms. En el servidor vale `inicial`. */
export function useAhora(inicial: number, cada = 1000): number {
  const p = pulso(cada);
  return useSyncExternalStore(p.suscribir, p.leer, () => inicial);
}

const sinCambios = () => () => {};
const esDueno = () => document.cookie.split('; ').includes('dueno=1');
const nadie = () => false;

/** true si en este navegador entró el dueño al panel (cookie `dueno=1`, que no da ningún permiso). */
export function useDueno(): boolean {
  return useSyncExternalStore(sinCambios, esDueno, nadie);
}
