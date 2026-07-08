import Badge from './Badge';

const ICONOS = {
  telefono: '📞',
  correo: '✉️',
  direccion: '📍',
};

function obtenerMedio(dato) {
  if (dato.telefono) return { medio: 'telefono', valor: dato.telefono };
  if (dato.correo) return { medio: 'correo', valor: dato.correo };
  return { medio: 'direccion', valor: dato.direccion };
}

export default function DatoContactoItem({ dato, onEliminar, eliminando }) {
  const { medio, valor } = obtenerMedio(dato);

  return (
    <li className="fila-dato-contacto">
      <span className="fila-dato-contacto__icono" aria-hidden="true">
        {ICONOS[medio]}
      </span>
      <span className="fila-dato-contacto__valor">{valor}</span>
      <Badge tipo={dato.tipo} />
      <button
        type="button"
        className="btn btn--icono"
        onClick={() => onEliminar(dato.id_dato_contacto)}
        disabled={eliminando}
        aria-label="Eliminar este dato de contacto"
        title="Eliminar"
      >
        🗑
      </button>
    </li>
  );
}
