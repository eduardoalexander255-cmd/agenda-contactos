import { SUPABASE_URL, SUPABASE_ANON_KEY, isConfigured } from './config';

// Cabeceras estándar exigidas por PostgREST (API REST autogenerada por Supabase)
function headers(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

// Traduce una respuesta fallida de fetch en un Error con mensaje entendible
async function assertOk(response) {
  if (!response.ok) {
    let detail = '';
    try {
      const body = await response.json();
      detail = body.message || body.hint || JSON.stringify(body);
    } catch {
      detail = response.statusText;
    }
    throw new Error(`Error ${response.status}: ${detail}`);
  }
  return response;
}

function checkConfig() {
  if (!isConfigured) {
    throw new Error(
      'Falta configurar Supabase. Copia .env.example a .env y agrega tu VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY.'
    );
  }
}

// ---------- Contactos ----------

export async function fetchContactos() {
  checkConfig();
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/contacto?select=*&order=apellido.asc,nombre.asc`,
    { headers: headers() }
  );
  await assertOk(res);
  return res.json();
}

export async function crearContacto({ nombre, apellido }) {
  checkConfig();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/contacto`, {
    method: 'POST',
    headers: headers({ Prefer: 'return=representation' }),
    body: JSON.stringify({ nombre, apellido }),
  });
  await assertOk(res);
  const rows = await res.json();
  return rows[0];
}

export async function actualizarContacto(idContacto, { nombre, apellido }) {
  checkConfig();
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/contacto?id_contacto=eq.${idContacto}`,
    {
      method: 'PATCH',
      headers: headers({ Prefer: 'return=representation' }),
      body: JSON.stringify({ nombre, apellido }),
    }
  );
  await assertOk(res);
  const rows = await res.json();
  return rows[0];
}

export async function eliminarContacto(idContacto) {
  checkConfig();
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/contacto?id_contacto=eq.${idContacto}`,
    { method: 'DELETE', headers: headers() }
  );
  await assertOk(res);
}

// ---------- Datos de contacto ----------

export async function fetchDatosContacto(idContacto) {
  checkConfig();
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/dato_contacto?id_contacto=eq.${idContacto}&select=*&order=id_dato_contacto.asc`,
    { headers: headers() }
  );
  await assertOk(res);
  return res.json();
}

export async function crearDatoContacto(dato) {
  checkConfig();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/dato_contacto`, {
    method: 'POST',
    headers: headers({ Prefer: 'return=representation' }),
    body: JSON.stringify(dato),
  });
  await assertOk(res);
  const rows = await res.json();
  return rows[0];
}

export async function eliminarDatoContacto(idDatoContacto) {
  checkConfig();
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/dato_contacto?id_dato_contacto=eq.${idDatoContacto}`,
    { method: 'DELETE', headers: headers() }
  );
  await assertOk(res);
}
