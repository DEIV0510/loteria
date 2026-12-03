import Link from 'next/link';
import { turnosDelDia } from '@/lib/agenda';
import { leerAjusteInterno, leerAjustes } from '@/lib/ajustes';
import { filas } from '@/lib/db';
import { leerEspacios, POSICIONES } from '@/lib/espacios';
import { fechaLarga, hoyISO, mayus } from '@/lib/fechas';
import { LOTERIAS } from '@/lib/juegos';
import { leerPremios } from '@/lib/premios';
import { resultadosDelDia } from '@/lib/resultados';
import { BotonRevisar } from './FormResultado';
import { TeclaWhatsapp } from './TeclaWhatsapp';

export const dynamic = 'force-dynamic';

function horaCorta(ms: number) {
  return new Date(ms).toLocaleString('es-CO', { timeZone: 'America/Bogota', hour: 'numeric', minute: '2-digit' }).replace(/\s/g, ' ');
}

export default async function PanelInicio() {
  // eslint-disable-next-line react-hooks/purity -- página del panel: se genera en cada visita
  const ahora = Date.now();
  const hoy = hoyISO(ahora);
  const [a, res, espacios, premios, claveCambiada, [rev]] = await Promise.all([
    leerAjustes(),
    resultadosDelDia(hoy),
    leerEspacios(),
    leerPremios(),
    leerAjusteInterno('clave_cambiada'),
    filas<{ m: number | null }>('SELECT MAX(ultima) AS m FROM revisiones'),
  ]);

  const turnos = turnosDelDia(hoy);
  const conResultado = new Set(res.map((r) => r.juego));
  const listos = turnos.filter((t) => conResultado.has(t.juego.slug)).length;
  const jugados = turnos.filter((t) => t.ms <= ahora).length;
  const esperando = turnos.filter((t) => t.ms <= ahora && !conResultado.has(t.juego.slug)).length;

  const encendidos = espacios.filter((e) => e.activo && e.imagen && e.enlace);
  const ocupados = new Set(encendidos.map((e) => e.posicion));
  const libres = POSICIONES.filter((p) => !ocupados.has(p.id));
  const conPremio = LOTERIAS.filter((l) => premios[l.slug]).length;
  const ultimaRevision = rev?.m ? Number(rev.m) : null;

  return (
    <div className="panel">
      <div>
        <h1>Panel de {a.nombre}</h1>
        <p className="ayuda">{mayus(fechaLarga(hoy))}</p>
      </div>

      {!claveCambiada && (
        <Link href="/admin/ajustes#clave" className="mensaje aviso enlace-aviso">
          Cambia la clave inicial del panel para que solo tú puedas entrar. <b>Cambiar clave</b>
        </Link>
      )}

      <div className="tablero">
        <Link href="/admin/resultados" className="tecla">
          <span className="tecla-titulo">Resultados de hoy</span>
          <span className="tecla-dato">
            {listos} <small>de {turnos.length}</small>
          </span>
          <span className={`tecla-sub${esperando ? ' pendiente' : ''}`}>
            {esperando ? `${esperando} esperando resultado` : jugados ? 'Al día' : 'Aún no empiezan los sorteos'}
          </span>
        </Link>

        <Link href="/admin/anuncios" className="tecla">
          <span className="tecla-titulo">Anuncios</span>
          <span className="tecla-dato">
            {encendidos.length} <small>en la página</small>
          </span>
          <span className="tecla-sub">{libres.length} lugares libres</span>
        </Link>

        <TeclaWhatsapp activo={a.whatsappActivo} tieneEnlace={!!a.whatsappUrl} />

        <Link href="/admin/ajustes#premios" className="tecla">
          <span className="tecla-titulo">Premios mayores</span>
          <span className="tecla-dato">
            {conPremio} <small>de {LOTERIAS.length}</small>
          </span>
          <span className="tecla-sub">Loterías con premio a la vista</span>
        </Link>

        <Link href="/admin/anuncios#adsense" className="tecla">
          <span className="tecla-titulo">Google AdSense</span>
          <span className={`tecla-estado ${a.adsenseCliente ? 'si' : 'no'}`}>{a.adsenseCliente ? 'Activo' : 'Sin activar'}</span>
          <span className="tecla-sub">{a.adsenseCliente ? a.adsenseCliente : 'Pega el código cuando Google apruebe'}</span>
        </Link>

        <Link href="/admin/ajustes#sitio" className="tecla">
          <span className="tecla-titulo">Nombre y contacto</span>
          <span className="tecla-estado">{a.nombre}</span>
          <span className="tecla-sub">{a.correo || 'Sin correo de contacto'}</span>
        </Link>
      </div>

      <div className="caja">
        <h2>Acciones rápidas</h2>
        <p className="ayuda">
          El robot revisa solo cada 2 minutos durante el día. Última revisión:{' '}
          <b>{ultimaRevision ? horaCorta(ultimaRevision) : 'todavía ninguna'}</b>
        </p>
        <BotonRevisar />
        <div className="atajos">
          <Link href="/admin/resultados#cargar" className="boton claro">
            Escribir un resultado
          </Link>
          <Link href={libres.length ? `/admin/anuncios?lugar=${libres[0].id}` : '/admin/anuncios'} className="boton claro">
            Poner un anuncio
          </Link>
          <a href="/" target="_blank" rel="noopener" className="boton claro">
            Ver la página
          </a>
          <Link href="/admin/ajustes#clave" className="boton claro">
            Cambiar clave
          </Link>
        </div>
      </div>
    </div>
  );
}
