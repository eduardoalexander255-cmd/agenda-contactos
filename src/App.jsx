import { useEffect, useState } from 'react';
import ContactList from './components/ContactList';
import ContactDetail from './components/ContactDetail';
import ContactForm from './components/ContactForm';
import ErrorBanner from './components/ErrorBanner';
import {
  fetchContactos,
  crearContacto,
  actualizarContacto,
  eliminarContacto,
} from './api/contactosApi';
import './App.css';

export default function App() {
  const [contactos, setContactos] = useState([]);
  const [cargandoLista, setCargandoLista] = useState(true);
  const [idSeleccionado, setIdSeleccionado] = useState(null);
  const [formulario, setFormulario] = useState(null); // null | 'nuevo' | 'editar'
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    cargarContactos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function cargarContactos({ seleccionarId } = {}) {
    setCargandoLista(true);
    setError('');
    try {
      const res = await fetchContactos();
      setContactos(res);
      if (seleccionarId) {
        setIdSeleccionado(seleccionarId);
      } else {
        setIdSeleccionado((actual) =>
          res.some((c) => c.id_contacto === actual) ? actual : res[0]?.id_contacto ?? null
        );
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargandoLista(false);
    }
  }

  async function manejarGuardarContacto(datos) {
    setGuardando(true);
    setError('');
    try {
      if (formulario === 'editar' && contactoSeleccionado) {
        await actualizarContacto(contactoSeleccionado.id_contacto, datos);
        await cargarContactos({ seleccionarId: contactoSeleccionado.id_contacto });
      } else {
        const nuevo = await crearContacto(datos);
        await cargarContactos({ seleccionarId: nuevo.id_contacto });
      }
      setFormulario(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  async function manejarEliminarContacto(idContacto) {
    setError('');
    try {
      await eliminarContacto(idContacto);
      await cargarContactos();
    } catch (err) {
      setError(err.message);
    }
  }

  const contactoSeleccionado = contactos.find((c) => c.id_contacto === idSeleccionado) || null;

  return (
    <div className="app">
      <header className="app__header">
        <h1>📇 Agenda de Contactos</h1>
      </header>

      <ErrorBanner mensaje={error} onCerrar={() => setError('')} />

      <main className="app__cuerpo">
        <ContactList
          contactos={contactos}
          contactoSeleccionadoId={idSeleccionado}
          onSeleccionar={setIdSeleccionado}
          onNuevoContacto={() => setFormulario('nuevo')}
          cargando={cargandoLista}
        />

        {contactoSeleccionado ? (
          <ContactDetail
            key={contactoSeleccionado.id_contacto}
            contacto={contactoSeleccionado}
            onEditar={() => setFormulario('editar')}
            onEliminarContacto={manejarEliminarContacto}
          />
        ) : (
          !cargandoLista && (
            <section className="panel panel--detalle panel--vacio">
              <p>Selecciona un contacto o crea uno nuevo para comenzar.</p>
            </section>
          )
        )}
      </main>

      {formulario && (
        <ContactForm
          contactoInicial={formulario === 'editar' ? contactoSeleccionado : null}
          onGuardar={manejarGuardarContacto}
          onCancelar={() => setFormulario(null)}
          guardando={guardando}
        />
      )}
    </div>
  );
}
