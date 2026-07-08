import { useState } from 'react';
import { validarContacto, sinErrores } from '../utils/validaciones';

export default function ContactForm({ contactoInicial, onGuardar, onCancelar, guardando }) {
  const [nombre, setNombre] = useState(contactoInicial?.nombre || '');
  const [apellido, setApellido] = useState(contactoInicial?.apellido || '');
  const [errores, setErrores] = useState({});

  function manejarSubmit(e) {
    e.preventDefault();
    const datos = { nombre: nombre.trim(), apellido: apellido.trim() };
    const erroresValidacion = validarContacto(datos);
    setErrores(erroresValidacion);
    if (sinErrores(erroresValidacion)) {
      onGuardar(datos);
    }
  }

  return (
    <div className="superposicion" role="dialog" aria-modal="true" aria-labelledby="titulo-form-contacto">
      <form className="tarjeta-modal" onSubmit={manejarSubmit} noValidate>
        <h2 id="titulo-form-contacto">
          {contactoInicial ? 'Editar contacto' : 'Nuevo contacto'}
        </h2>

        <label className="campo">
          <span>Nombre</span>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            autoFocus
            aria-invalid={Boolean(errores.nombre)}
          />
          {errores.nombre && <span className="texto-error">{errores.nombre}</span>}
        </label>

        <label className="campo">
          <span>Apellido</span>
          <input
            type="text"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
            aria-invalid={Boolean(errores.apellido)}
          />
          {errores.apellido && <span className="texto-error">{errores.apellido}</span>}
        </label>

        <div className="acciones-modal">
          <button type="button" className="btn btn--secundario" onClick={onCancelar} disabled={guardando}>
            Cancelar
          </button>
          <button type="submit" className="btn btn--primario" disabled={guardando}>
            {guardando ? 'Guardando…' : 'Guardar'}
          </button>
        </div>
      </form>
    </div>
  );
}
