-- Esquema de base de datos para la Agenda de Contactos
-- Ejecutar en el SQL Editor de Supabase (Project > SQL Editor > New query)

-- Tabla contacto
create table if not exists contacto (
  id_contacto bigint generated always as identity primary key,
  nombre      varchar not null,
  apellido    varchar not null
);

-- Tabla dato_contacto
-- Cada fila representa UN set de datos (telefono, correo O direccion) con un tipo asociado.
create table if not exists dato_contacto (
  id_dato_contacto bigint generated always as identity primary key,
  id_contacto       bigint not null references contacto (id_contacto) on delete cascade,
  tipo              varchar not null check (tipo in ('Personal', 'Trabajo', 'Casa')),
  correo            varchar,
  telefono          varchar,
  direccion         text,
  -- Garantiza que se cargue exactamente un medio de contacto por fila
  constraint chk_un_solo_medio check (
    (case when correo    is not null then 1 else 0 end) +
    (case when telefono  is not null then 1 else 0 end) +
    (case when direccion is not null then 1 else 0 end) = 1
  )
);

create index if not exists idx_dato_contacto_id_contacto on dato_contacto (id_contacto);

-- Habilitar Row Level Security (obligatorio en Supabase)
alter table contacto enable row level security;
alter table dato_contacto enable row level security;

-- Políticas abiertas para uso con la clave anónima (adecuado para este proyecto académico).
-- En un proyecto real, restringir según autenticación de usuarios.
create policy "Acceso publico contacto" on contacto
  for all
  using (true)
  with check (true);

create policy "Acceso publico dato_contacto" on dato_contacto
  for all
  using (true)
  with check (true);
