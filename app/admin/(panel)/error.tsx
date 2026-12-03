'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { startTransition } from 'react';

/** Si algo falla (señal débil, base de datos ocupada), el panel no queda en blanco. */
export default function ErrorPanel({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="panel">
      <div className="caja">
        <h2>No se pudo cargar esta parte del panel</h2>
        <p className="ayuda">Puede ser la señal de internet. Tus datos están guardados; vuelve a intentar.</p>
        <div className="acciones">
          <button
            type="button"
            className="boton"
            onClick={() =>
              startTransition(() => {
                router.refresh();
                reset();
              })
            }
          >
            Reintentar
          </button>
          <Link href="/admin" className="boton claro">
            Ir al inicio del panel
          </Link>
        </div>
      </div>
    </div>
  );
}
