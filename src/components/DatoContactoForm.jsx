import { useState } from 'react';
import { TIPOS_CONTACTO, MEDIOS, validarDatoContacto, sinErrores } from '../utils/validaciones';

const PLACEHOLDERS = {
  telefono: 'Ej: +56 9 1234 5678',
  correo: 'Ej: nombre@correo.com',
  direccion: 'Ej: Av. Siempre Viva 742, Springfield',
};

export default function DatoContactoForm({ onAgregar, onCancelar, guardando }) {
  const [tipo, setTipo] = useState('Personal');
  const [medio, setMedio] = useState('telefono');
  const [valor, setValor] = useState('');
  const [errores, setErrores] = useState({});

  function manejarSubmit(e) {
    e.preventDefault();
    const erroresValidacion = validarDatoContacto({ tipo, medio, valor });
    setErrores(erroresValidacion);
    if (sinErrores(erroresValidacion)) {
      onAgregar({ tipo, medio, valor: valor.trim() });
      setValor('');
    }
  }

  return (
    <form className="form-dato-contacto" onSubmit={manejarSubmit} noValidate>
      <div className="fila-campos">
        <label className="campo">
          <span>Tipo</span>
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            {TIPOS_CONTACTO.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="campo">
          <span>Dato a ingresar</span>
          <select value={medio} onChange={(e) => setMedio(e.target.value)}>
            {MEDIOS.map((m) => (
              <option key={m.valor} value={m.valor}>
                {m.etiqueta}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="campo">
        <span>{MEDIOS.find((m) => m.valor === medio)?.etiqueta}</span>
        {medio === 'direccion' ? (
          <textarea
            rows={2}
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder={PLACEHOLDERS[medio]}
            aria-invalid={Boolean(errores.valor)}
          />
        ) : (
          <input
            type={medio === 'correo' ? 'email' : 'tel'}
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder={PLACEHOLDERS[medio]}
            aria-invalid={Boolean(errores.valor)}
          />
        )}
        {errores.valor && <span className="texto-error">{errores.valor}</span>}
      </label>

      <div className="acciones-modal">
        <button type="button" className="btn btn--secundario" onClick={onCancelar} disabled={guardando}>
          Cancelar
        </button>
        <button type="submit" className="btn btn--primario" disabled={guardando}>
          {guardando ? 'Agregando…' : 'Agregar dato'}
        </button>
      </div>
    </form>
  );
}
