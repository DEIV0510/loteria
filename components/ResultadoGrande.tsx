import { diaSemana, fechaLarga, hora12 } from '@/lib/fechas';
import { textoPremio } from '@/lib/premios';
import type { FilaResultado, Juego } from '@/lib/tipos';
import { LogoLoteria } from './LogoLoteria';
import { Balotas, Cifras, Numero } from './Numero';

/**
 * El cuadro del resultado de un sorteo. Lleva dentro el nombre, la fecha y la hora
 * porque la gente le toma captura para compartirlo en sus grupos.
 */
export function ResultadoGrande({ juego, r, premio }: { juego: Juego; r: FilaResultado; premio?: number }) {
  const p = textoPremio(premio);
  const hora = juego.horario[diaSemana(r.fecha)];
  return (
    <div className="resultado-grande">
      <div className="resultado-cabeza">
        <span className="resultado-nombre">{juego.nombre}</span>
        <LogoLoteria juego={juego} clase="grande" />
      </div>
      <span className="resultado-fecha">
        Jugó el {fechaLarga(r.fecha)}
        {hora && <> · {hora12(hora)}</>}
      </span>
      <span className="destacado-numeros">
        <Numero r={r} tam="grande" cae />
        {r.serie && (
          <span className="serie">
            <span className="serie-rotulo">Serie</span>
            <Cifras numero={r.serie} tam="serie" />
          </span>
        )}
        {r.animal && (
          <span className="animal">
            <span className="serie-rotulo">Animal</span>
            <b>{r.animal}</b>
          </span>
        )}
      </span>
      <div className="datos">
        {r.quinta && (
          <div className="dato">
            <span>Quinta</span>
            <b>{r.quinta}</b>
          </div>
        )}
        {r.signo && (
          <div className="dato">
            <span>Signo</span>
            <b>{r.signo}</b>
          </div>
        )}
        {r.sorteo && (
          <div className="dato">
            <span>Sorteo</span>
            <b>{r.sorteo}</b>
          </div>
        )}
        {juego.tipo === 'baloto' && r.balotas && (
          <div className="dato">
            <span>Superbalota</span>
            <b>{r.balotas.find((b) => b.super)?.n ?? '—'}</b>
          </div>
        )}
        {juego.canal && (
          <div className="dato">
            <span>Transmisión</span>
            <b style={{ fontSize: '1rem', paddingTop: 4 }}>{juego.canal}</b>
          </div>
        )}
      </div>
      {p && (
        <span className="premio">
          Premio mayor <b className="num">{p}</b>
        </span>
      )}
      {r.revancha && (
        <div className="dato">
          <span>Revancha</span>
          <Balotas r={r} revancha />
        </div>
      )}
    </div>
  );
}
