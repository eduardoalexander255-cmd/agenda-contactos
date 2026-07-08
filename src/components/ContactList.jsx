import { useMemo, useState } from 'react';

export default function ContactList({
  contactos,
  contactoSeleccionadoId,
  onSeleccionar,
  onNuevoContacto,
  cargando,
}) {
  const [busqueda, setBusqueda] = useState('');

  const contactosFiltrados = useMemo(() => {
    const termino = busqueda.trim().toLowerCase();
    if (!termino) return contactos;
    return contactos.filter((c) =>
      `${c.nombre} ${c.apellido}`.toLowerCase().includes(termino)
    );
  }, [contactos, busqueda]);

  return (
    <aside className="panel panel--lista">
      <div className="panel__encabezado">
        <h2>Contactos</h2>
        <button type="button" className="btn btn--primario" onClick={onNuevoContacto}>
          + Nuevo
        </button>
      </div>

      <input
        type="search"
        className="input-busqueda"
        placeholder="Buscar por nombre o apellido…"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        aria-label="Buscar contacto"
      />

      {cargando && <p className="texto-tenue">Cargando contactos…</p>}

      {!cargando && contactosFiltrados.length === 0 && (
        <p className="texto-tenue">
          {contactos.length === 0
            ? 'Aún no tienes contactos. Crea el primero.'
            : 'Ningún contacto coincide con tu búsqueda.'}
        </p>
      )}

      <ul className="lista-contactos">
        {contactosFiltrados.map((c) => (
          <li key={c.id_contacto}>
            <button
              type="button"
              className={
                'lista-contactos__item' +
                (c.id_contacto === contactoSeleccionadoId ? ' esta-seleccionado' : '')
              }
              onClick={() => onSeleccionar(c.id_contacto)}
            >
              <span className="avatar" aria-hidden="true">
                {c.nombre?.[0]?.toUpperCase()}
                {c.apellido?.[0]?.toUpperCase()}
              </span>
              <span>
                {c.nombre} {c.apellido}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
