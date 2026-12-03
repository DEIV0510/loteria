import Link from 'next/link';
import { leerAjustes } from '@/lib/ajustes';
import { FORMATOS, leerEspacios, POSICIONES, posicionValida, type Espacio } from '@/lib/espacios';
import { FormAdsense } from '../ajustes/Formularios';
import { TarjetaAnuncio } from './TarjetaAnuncio';

export const dynamic = 'force-dynamic';

/** Qué imagen se abre al tocar «Poner anuncio» en un lugar: la que ya está ahí, una sin usar o una apagada. */
function elegir(lista: Espacio[], lugar: string): Espacio | null {
  return (
    lista.find((e) => e.posicion === lugar) ??
    lista.find((e) => !e.imagen) ??
    lista.find((e) => !e.activo) ??
    null
  );
}

export default async function PanelAnuncios({ searchParams }: { searchParams: Promise<{ lugar?: string }> }) {
  const { lugar: pedido } = await searchParams;
  const [lista, a] = await Promise.all([leerEspacios(), leerAjustes()]);
  const lugar = pedido && posicionValida(pedido) ? pedido : null;
  const objetivo = lugar ? elegir(lista, lugar) : null;
  const numero = (id: string) => lista.findIndex((e) => e.id === id) + 1;
  const formatos = FORMATOS.map((f) => ({ id: f.id, nombre: f.nombre, ayuda: f.ayuda }));
  const posiciones = POSICIONES.map((p) => ({ id: p.id, nombre: p.nombre, ayuda: p.ayuda }));

  return (
    <div className="panel">
      <div>
        <h1>Anuncios</h1>
        <p className="ayuda">
          Imágenes con enlace (tu grupo de WhatsApp, un cliente que te paga, otra página). Mientras un lugar esté libre, los
          visitantes no ven nada ahí; tú sí ves el aviso «Espacio para anuncio» cuando entras al panel.
        </p>
      </div>

      <div className="caja">
        <h2>Lugares de la página</h2>
        <div className="mapa">
          {POSICIONES.map((p) => {
            const aqui = lista.filter((e) => e.posicion === p.id);
            const vistos = aqui.filter((e) => e.activo && e.imagen && e.enlace);
            const apagadas = aqui.filter((e) => e.imagen && !vistos.includes(e));
            const destino = vistos[0] ?? apagadas[0] ?? aqui[0] ?? elegir(lista, p.id);
            return (
              <div key={p.id} className="mapa-fila">
                <div>
                  <b>{p.nombre}</b>
                  <span className={`anuncio-estado ${vistos.length ? 'si' : 'no'}`}>
                    {vistos.length
                      ? `Ocupado: ${vistos.map((e) => `imagen ${numero(e.id)}`).join(' y ')}`
                      : apagadas.length
                        ? `Libre (imagen ${numero(apagadas[0].id)} apagada)`
                        : 'Libre'}
                  </span>
                </div>
                {destino ? (
                  <Link
                    href={vistos.length ? `#${destino.id}` : `/admin/anuncios?lugar=${p.id}#${destino.id}`}
                    className={`boton${vistos.length ? ' claro' : ''}`}
                  >
                    {vistos.length ? 'Ver' : 'Poner anuncio'}
                  </Link>
                ) : (
                  <span className="ayuda">Las 8 en uso</span>
                )}
              </div>
            );
          })}
        </div>
        <p className="ayuda">
          Formato: horizontal 16:9 (1280 × 720 px) o cuadrada 1:1 (1080 × 1080 px). Si dos imágenes van en el mismo lugar,
          salen una al lado de la otra.
        </p>
      </div>

      {lugar && !objetivo && (
        <p className="mensaje error">Las 8 imágenes están encendidas. Apaga una o cámbiale el lugar para usar este espacio.</p>
      )}

      {lista.map((x, i) => {
        const esObjetivo = objetivo?.id === x.id;
        const posicion = esObjetivo && lugar ? lugar : x.posicion;
        return (
          <TarjetaAnuncio
            key={esObjetivo ? `${x.id}-${lugar}` : x.id}
            id={x.id}
            numero={i + 1}
            posicion={posicion}
            lugar={POSICIONES.find((p) => p.id === x.posicion)?.nombre ?? ''}
            formato={x.formato}
            imagen={x.imagen}
            enlace={x.enlace}
            texto={x.texto}
            activo={x.activo}
            abrir={esObjetivo}
            formatos={formatos}
            posiciones={posiciones}
          />
        );
      })}

      <div id="adsense">
        <FormAdsense codigo={a.adsenseCliente} />
      </div>
    </div>
  );
}
