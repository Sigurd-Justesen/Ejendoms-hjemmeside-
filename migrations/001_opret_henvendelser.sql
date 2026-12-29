create table if not exists henvendelser (
  id bigserial primary key,
  oprettet timestamptz not null default now(),
  navn text not null,
  firma text not null default '',
  telefon text not null,
  email text not null,
  ejendom text not null,
  besked text not null
);

create index if not exists henvendelser_oprettet_idx on henvendelser (oprettet desc);
create index if not exists henvendelser_email_idx on henvendelser (email, oprettet desc);
