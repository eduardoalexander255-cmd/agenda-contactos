export default function ConfirmDialog({ titulo, mensaje, onConfirmar, onCancelar, procesando }) {
  return (
    <div className="superposicion" role="dialog" aria-modal="true" aria-labelledby="titulo-confirm">
      <div className="tarjeta-modal tarjeta-modal--angosta">
        <h2 id="titulo-confirm">{titulo}</h2>
        <p>{mensaje}</p>
        <div className="acciones-modal">
          <button type="button" className="btn btn--secundario" onClick={onCancelar} disabled={procesando}>
            Cancelar
          </button>
          <button type="button" className="btn btn--peligro" onClick={onConfirmar} disabled={procesando}>
            {procesando ? 'Eliminando…' : 'Eliminar'}
          </button>
        </div>
      </div>
    </div>
  );
}
