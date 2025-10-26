drop table if exists ventas;

create type estado_pago as enum ('pendiente', 'pagado', 'cancelado');

create table ventas (
  id bigint primary key generated always as identity not null,
  cliente text not null,
  fecha date not null,
  pago estado_pago default 'pendiente' not null,
  productos text[] not null default array[]::text[],
  total numeric(10,2) not null check (total >= 0),
  creado_en timestamp default now() not null
);
