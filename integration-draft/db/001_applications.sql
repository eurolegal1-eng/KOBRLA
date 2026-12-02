-- DRAFT migration: apply to a dedicated reviewed Supabase project, never public static storage.
create table public.kobrla_applications (
 id uuid primary key,
 request_key uuid not null unique,
 state text not null check (state in ('submitted','under_review','board_approved_notice_pending','rejected')),
 data jsonb not null,
 terms_snapshot text not null,
 privacy_snapshot text not null,
 received_at timestamptz not null,
 decision jsonb,
 mail_state text not null default 'receipt_pending',
 payment_state text not null default 'not_requested',
 contract_effective boolean not null default false check (contract_effective=false)
);
alter table public.kobrla_applications enable row level security;
revoke all on public.kobrla_applications from anon,authenticated;
grant select, insert, update on public.kobrla_applications to service_role;
-- Intentionally no public SELECT policy, public profile publication or effective-contract transition.
-- Add immutable audit/notice-delivery tables and the approved acceptance dispatcher before activation.
