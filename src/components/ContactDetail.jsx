import { useEffect, useState } from 'react';
import DatoContactoForm from './DatoContactoForm';
import DatoContactoItem from './DatoContactoItem';
import ConfirmDialog from './ConfirmDialog';
import ErrorBanner from './ErrorBanner';
import {
  fetchDatosContacto,
  crearDatoContacto,
  eliminarDatoContacto,
} from '../api/contactosApi';

export default function ContactDetail({ contacto, onEditar, onEliminarContacto }) {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [mostrarFormDato, setMostrarFormDato] = useState(false);
  const [guardandoDato, setGuardandoDato] = useState(false);
  const [eliminandoDatoId, setEliminandoDatoId] = useState(null);
  const [confirmarEliminarContacto, setConfirmarEliminarContacto] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError('');
    fetchDatosContacto(contacto.id_contacto)
      .then((res) => activo && setDatos(res))
      .catch((err) => activo && setError(err.message))
      .finally(() => activo && setCargando(false));
    return () => {
      activo = false;
    };
  }, [contacto.id_contacto]);

  async function manejarAgregarDato({ tipo, medio, valor }) {
    setGuardandoDato(true);
    setError('');
    try {
      const payload = {
        id_contacto: contacto.id_contacto,
        tipo,
        correo: medio === 'correo' ? valor : null,
        telefono: medio === 'telefono' ? valor : null,
        direccion: medio === 'direccion' ? valor : null,
      };
      const nuevo = await crearDatoContacto(payload);
      setDatos((prev) => [...prev, nuevo]);
      setMostrarFormDato(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardandoDato(false);
    }
  }

  async function manejarEliminarDato(idDatoContacto) {
    setEliminandoDatoId(idDatoContacto);
    setError('');
    try {
      await eliminarDatoContacto(idDatoContacto);
      setDatos((prev) => prev.filter((d) => d.id_dato_contacto !== idDatoContacto));
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoDatoId(null);
    }
  }

  return (
    <section className="panel panel--detalle">
      <ErrorBanner mensaje={error} onCerrar={() => setError('')} />

      <div className="panel__encabezado">
        <div>
          <h2>
            {contacto.nombre} {contacto.apellido}
          </h2>
          <p className="texto-tenue">
            {datos.length} {datos.length === 1 ? 'dato de contacto' : 'datos de contacto'}
          </p>
        </div>
        <div className="acciones-encabezado">
          <button type="button" className="btn btn--secundario" onClick={onEditar}>
            Editar
          </button>
          <button
            type="button"
            className="btn btn--peligro-tenue"
            onClick={() => setConfirmarEliminarContacto(true)}
          >
            Eliminar contacto
          </button>
        </div>
      </div>

      {cargando && <p className="texto-tenue">Cargando datos de contacto…</p>}

      {!cargando && (
        <>
          <ul className="lista-datos-contacto">
            {datos.map((d) => (
              <DatoContactoItem
                key={d.id_dato_contacto}
                dato={d}
                onEliminar={manejarEliminarDato}
                eliminando={eliminandoDatoId === d.id_dato_contacto}
              />
            ))}
          </ul>

          {datos.length === 0 && (
            <p className="texto-tenue">
              Este contacto todavía no tiene teléfonos, correos ni direcciones.
            </p>
          )}

          {mostrarFormDato ? (
            <DatoContactoForm
              onAgregar={manejarAgregarDato}
              onCancelar={() => setMostrarFormDato(false)}
              guardando={guardandoDato}
            />
          ) : (
            <button
              type="button"
              className="btn btn--primario btn--agregar-dato"
              onClick={() => setMostrarFormDato(true)}
            >
              + Agregar dato de contacto
            </button>
          )}
        </>
      )}

      {confirmarEliminarContacto && (
        <ConfirmDialog
          titulo="Eliminar contacto"
          mensaje={`¿Seguro que quieres eliminar a ${contacto.nombre} ${contacto.apellido}? Se eliminarán también todos sus datos de contacto.`}
          onCancelar={() => setConfirmarEliminarContacto(false)}
          onConfirmar={() => onEliminarContacto(contacto.id_contacto)}
        />
      )}
    </section>
  );
}
