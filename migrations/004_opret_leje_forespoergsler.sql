create table if not exists leje_forespoergsler (
  id bigserial primary key,
  oprettet timestamptz not null default now(),
  maskine_id text not null,
  maskine_navn text not null,
  fra_dato date not null,
  til_dato date not null,
  levering text not null,
  navn text not null,
  telefon text not null,
  email text not null,
  besked text not null default '',
  samtykke boolean not null default false,
  samtykke_tidspunkt timestamptz
);

create index if not exists leje_forespoergsler_oprettet_idx on leje_forespoergsler (oprettet desc);
create index if not exists leje_forespoergsler_email_idx on leje_forespoergsler (email, oprettet desc);
