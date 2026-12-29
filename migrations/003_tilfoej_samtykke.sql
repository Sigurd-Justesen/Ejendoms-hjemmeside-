alter table henvendelser add column if not exists samtykke boolean not null default false;
alter table henvendelser add column if not exists samtykke_tidspunkt timestamptz;
