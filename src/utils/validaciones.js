export const TIPOS_CONTACTO = ['Personal', 'Trabajo', 'Casa'];

export const MEDIOS = [
  { valor: 'telefono', etiqueta: 'Teléfono' },
  { valor: 'correo', etiqueta: 'Correo electrónico' },
  { valor: 'direccion', etiqueta: 'Dirección postal' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TELEFONO_REGEX = /^[+]?[\d\s()-]{7,20}$/;

export function validarContacto({ nombre, apellido }) {
  const errores = {};
  if (!nombre || !nombre.trim()) {
    errores.nombre = 'El nombre es obligatorio.';
  } else if (nombre.trim().length > 100) {
    errores.nombre = 'El nombre es demasiado largo (máx. 100 caracteres).';
  }

  if (!apellido || !apellido.trim()) {
    errores.apellido = 'El apellido es obligatorio.';
  } else if (apellido.trim().length > 100) {
    errores.apellido = 'El apellido es demasiado largo (máx. 100 caracteres).';
  }

  return errores;
}

export function validarDatoContacto({ tipo, medio, valor }) {
  const errores = {};

  if (!tipo || !TIPOS_CONTACTO.includes(tipo)) {
    errores.tipo = 'Selecciona un tipo válido (Personal, Trabajo o Casa).';
  }

  if (!medio) {
    errores.medio = 'Selecciona qué dato vas a ingresar.';
    return errores;
  }

  const valorLimpio = (valor || '').trim();

  if (!valorLimpio) {
    errores.valor = 'Este campo es obligatorio.';
    return errores;
  }

  if (medio === 'correo' && !EMAIL_REGEX.test(valorLimpio)) {
    errores.valor = 'Ingresa un correo electrónico válido.';
  }

  if (medio === 'telefono' && !TELEFONO_REGEX.test(valorLimpio)) {
    errores.valor = 'Ingresa un teléfono válido (solo números, espacios, +, - y paréntesis).';
  }

  if (medio === 'direccion' && valorLimpio.length < 5) {
    errores.valor = 'La dirección es demasiado corta.';
  }

  return errores;
}

export const sinErrores = (errores) => Object.keys(errores).length === 0;
