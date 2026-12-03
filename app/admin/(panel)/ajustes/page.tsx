import Link from 'next/link';
import { leerAjustes } from '@/lib/ajustes';
import { LOTERIAS } from '@/lib/juegos';
import { leerPremios } from '@/lib/premios';
import { FormClave, FormPremios, FormSitio, FormWhatsapp } from './Formularios';

export const dynamic = 'force-dynamic';

export default async function PanelAjustes() {
  const [a, premios] = await Promise.all([leerAjustes(), leerPremios()]);
  return (
    <div className="panel">
      <div>
        <h1>Ajustes</h1>
        <p className="ayuda">
          Cada bloque se guarda por separado. Las imágenes y AdSense están en <Link href="/admin/anuncios">Anuncios</Link>.
        </p>
      </div>
      <nav className="saltos" aria-label="Bloques">
        <a href="#sitio">Nombre y contacto</a>
        <a href="#whatsapp">WhatsApp</a>
        <a href="#premios">Premios</a>
        <a href="#clave">Clave</a>
      </nav>
      <FormSitio a={a} />
      <FormWhatsapp a={a} />
      <FormPremios loterias={LOTERIAS.map((l) => ({ slug: l.slug, nombre: l.nombre, millones: premios[l.slug] ?? null }))} />
      <FormClave />
    </div>
  );
}
