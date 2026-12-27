-- Ignivance Admin: full schema.
-- Roles: admin (founders, everything), employee and intern (only their own records).
-- Nothing here is readable by anonymous visitors.

-- ───────────────────────── Team and access ─────────────────────────

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'intern' check (role in ('admin', 'employee', 'intern')),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Admins add an email here; that person can then create their password on the sign-in page.
create table public.team_invites (
  email text primary key check (email = lower(email)),
  full_name text,
  role text not null default 'intern' check (role in ('admin', 'employee', 'intern')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin' and active);
$$;

create or replace function public.is_member()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.profiles where id = auth.uid() and active);
$$;

-- Sign-up gate: the very first account becomes admin; after that only invited emails may sign up.
create or replace function public.gate_signup()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if exists (select 1 from public.profiles where role = 'admin')
     and not exists (select 1 from public.team_invites where email = lower(new.email)) then
    raise exception 'This email has not been invited to Ignivance Admin';
  end if;
  return new;
end;
$$;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  inv public.team_invites;
  first_admin boolean := not exists (select 1 from public.profiles where role = 'admin');
begin
  select * into inv from public.team_invites where email = lower(new.email);
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    lower(new.email),
    coalesce(inv.full_name, split_part(new.email, '@', 1)),
    case when first_admin then 'admin' else coalesce(inv.role, 'intern') end
  );
  update public.people set profile_id = new.id where lower(email) = lower(new.email) and profile_id is null;
  return new;
end;
$$;

-- ───────────────────────── Company settings ─────────────────────────

create table public.org_settings (
  id int primary key default 1 check (id = 1),
  brand_name text not null default 'Ignivance Technology',
  legal_name text not null default 'Ignivance Technology Private Limited',
  address text default 'Hyderabad, Telangana, India',
  state text default 'Telangana',
  state_code text default '36',
  gst_registered boolean not null default false,
  gstin text,
  pan text,
  cin text,
  lut_number text,
  email text default 'ignivance@zohomail.in',
  phone text default '+91 7989442841',
  website text default 'ignivance.in',
  bank_name text,
  account_name text,
  account_number text,
  ifsc text,
  upi_id text,
  default_sac text default '998314',
  gst_rate numeric(5,2) not null default 18,
  invoice_prefix text not null default 'IGV',
  quote_prefix text not null default 'IGV-Q',
  credit_prefix text not null default 'IGV-CN',
  receipt_prefix text not null default 'IGV-R',
  payment_terms_days int not null default 7,
  invoice_terms text default E'Payment due within 7 days of the invoice date.\nPlease mention the invoice number with your payment.\nTDS, if deducted, must be deposited and Form 16A shared within the due date.',
  quote_terms text default E'This quotation is valid until the date shown above.\n50% advance to start, 50% before launch, unless agreed otherwise.\nHosting, domain and third-party fees are billed at actuals.\nScope changes after approval are quoted separately.',
  signatory_name text default 'Uday Kiran Koshika',
  signatory_title text default 'Founder',
  updated_at timestamptz not null default now()
);
insert into public.org_settings (id) values (1);

-- ───────────────────────── Clients, leads, projects ─────────────────────────

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text,
  phone text,
  gstin text,
  address text,
  city text,
  state text,
  state_code text,
  country text not null default 'India',
  notes text,
  created_at timestamptz not null default now()
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text,
  phone text,
  source text,
  service text,
  budget numeric(12,2),
  status text not null default 'new' check (status in ('new', 'talking', 'quoted', 'won', 'lost')),
  next_follow_up date,
  notes text,
  client_id uuid references public.clients (id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  client_id uuid references public.clients (id) on delete set null,
  status text not null default 'planning' check (status in ('planning', 'active', 'on_hold', 'completed', 'cancelled')),
  start_date date,
  due_date date,
  budget numeric(12,2),
  description text,
  created_at timestamptz not null default now()
);

-- ───────────────────────── Money ─────────────────────────

-- Gap-free numbering per document kind and Indian financial year (April to March).
create table public.doc_counters (
  kind text not null,
  fy text not null,
  last_no int not null default 0,
  primary key (kind, fy)
);

create or replace function public.next_doc_number(p_kind text, p_date date default current_date)
returns text language plpgsql security definer set search_path = ''
as $$
declare
  y int := extract(year from p_date)::int;
  start_y int := case when extract(month from p_date) >= 4 then y else y - 1 end;
  fy text := lpad((start_y % 100)::text, 2, '0') || '-' || lpad(((start_y + 1) % 100)::text, 2, '0');
  prefix text;
  n int;
begin
  if not public.is_admin() then raise exception 'Only admins can issue document numbers'; end if;
  select case p_kind
           when 'invoice' then invoice_prefix
           when 'proforma' then invoice_prefix || '-PF'
           when 'quote' then quote_prefix
           when 'credit_note' then credit_prefix
           when 'receipt' then receipt_prefix
         end
    into prefix from public.org_settings where id = 1;
  if prefix is null then raise exception 'Unknown document kind %', p_kind; end if;
  insert into public.doc_counters (kind, fy, last_no) values (p_kind, fy, 1)
  on conflict (kind, fy) do update set last_no = public.doc_counters.last_no + 1
  returning last_no into n;
  return prefix || '/' || fy || '/' || lpad(n::text, 4, '0');
end;
$$;

-- Line items are stored as JSON: [{ "description", "sac", "qty", "rate" }]
create table public.quotations (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  client_id uuid not null references public.clients (id) on delete restrict,
  project_id uuid references public.projects (id) on delete set null,
  issue_date date not null default current_date,
  valid_until date,
  status text not null default 'draft' check (status in ('draft', 'sent', 'accepted', 'rejected', 'expired')),
  subject text,
  items jsonb not null default '[]',
  discount numeric(12,2) not null default 0,
  tax_mode text not null default 'intra' check (tax_mode in ('intra', 'inter', 'export', 'none')),
  gst_rate numeric(5,2) not null default 18,
  subtotal numeric(12,2) not null default 0,
  tax_total numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  notes text,
  terms text,
  created_at timestamptz not null default now()
);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  number text not null unique,
  kind text not null default 'invoice' check (kind in ('invoice', 'proforma', 'credit_note')),
  client_id uuid not null references public.clients (id) on delete restrict,
  quotation_id uuid references public.quotations (id) on delete set null,
  project_id uuid references public.projects (id) on delete set null,
  ref_invoice_id uuid references public.invoices (id) on delete set null,
  issue_date date not null default current_date,
  due_date date,
  status text not null default 'draft' check (status in ('draft', 'sent', 'partial', 'paid', 'cancelled')),
  place_of_supply text,
  tax_mode text not null default 'intra' check (tax_mode in ('intra', 'inter', 'export', 'none')),
  gst_rate numeric(5,2) not null default 18,
  items jsonb not null default '[]',
  discount numeric(12,2) not null default 0,
  subtotal numeric(12,2) not null default 0,
  cgst numeric(12,2) not null default 0,
  sgst numeric(12,2) not null default 0,
  igst numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  amount_paid numeric(12,2) not null default 0,
  notes text,
  terms text,
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  receipt_number text unique,
  invoice_id uuid not null references public.invoices (id) on delete cascade,
  paid_on date not null default current_date,
  amount numeric(12,2) not null check (amount >= 0),
  tds numeric(12,2) not null default 0 check (tds >= 0),
  method text default 'UPI' check (method in ('UPI', 'Bank transfer', 'Cash', 'Cheque', 'Card', 'Other')),
  reference text,
  notes text,
  created_at timestamptz not null default now()
);

-- Keep invoice.amount_paid and status in step with payments (TDS counts as settled).
create or replace function public.sync_invoice_paid()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  inv_id uuid := coalesce(new.invoice_id, old.invoice_id);
  paid numeric;
begin
  select coalesce(sum(amount + tds), 0) into paid from public.payments where invoice_id = inv_id;
  update public.invoices
     set amount_paid = paid,
         status = case
           when status = 'cancelled' then status
           when paid >= total and total > 0 then 'paid'
           when paid > 0 then 'partial'
           when status in ('paid', 'partial') then 'sent'
           else status end
   where id = inv_id;
  return null;
end;
$$;

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  spent_on date not null default current_date,
  category text not null default 'Tools' check (category in ('Hosting', 'Domains', 'Tools', 'Salaries', 'Stipends', 'Marketing', 'Travel', 'Office', 'Taxes', 'Other')),
  vendor text,
  description text,
  amount numeric(12,2) not null check (amount >= 0),
  gst_amount numeric(12,2) not null default 0,
  paid_via text,
  project_id uuid references public.projects (id) on delete set null,
  receipt_path text,
  created_at timestamptz not null default now()
);

-- ───────────────────────── People ─────────────────────────

create table public.people (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid unique references public.profiles (id) on delete set null,
  kind text not null default 'intern' check (kind in ('employee', 'intern')),
  full_name text not null,
  email text,
  phone text,
  designation text,
  department text,
  start_date date,
  end_date date,
  monthly_pay numeric(12,2) not null default 0,
  mentor text,
  college text,
  status text not null default 'active' check (status in ('active', 'completed', 'left')),
  pan text,
  bank_account text,
  ifsc text,
  address text,
  emergency_contact text,
  notes text,
  created_at timestamptz not null default now()
);

create or replace function public.my_person_id()
returns uuid language sql stable security definer set search_path = ''
as $$
  select id from public.people where profile_id = auth.uid() limit 1;
$$;

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.people (id) on delete cascade,
  day date not null default current_date,
  status text not null default 'present' check (status in ('present', 'wfh', 'half_day', 'absent', 'leave', 'holiday')),
  note text,
  unique (person_id, day)
);

create table public.leaves (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.people (id) on delete cascade,
  from_date date not null,
  to_date date not null,
  type text not null default 'casual' check (type in ('casual', 'sick', 'unpaid', 'other')),
  reason text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  check (to_date >= from_date)
);

create table public.payslips (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.people (id) on delete cascade,
  month date not null,
  basic numeric(12,2) not null default 0,
  hra numeric(12,2) not null default 0,
  allowances numeric(12,2) not null default 0,
  deductions numeric(12,2) not null default 0,
  tds numeric(12,2) not null default 0,
  net_pay numeric(12,2) generated always as (basic + hra + allowances - deductions - tds) stored,
  paid_on date,
  notes text,
  created_at timestamptz not null default now(),
  unique (person_id, month)
);

-- ───────────────────────── Work ─────────────────────────

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references public.projects (id) on delete cascade,
  title text not null,
  description text,
  assignee uuid references public.profiles (id) on delete set null,
  status text not null default 'todo' check (status in ('todo', 'doing', 'review', 'done')),
  priority text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  due_date date,
  rating int check (rating between 1 and 5),
  created_at timestamptz not null default now()
);

create table public.work_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  log_date date not null default current_date,
  hours numeric(4,1) not null default 0 check (hours between 0 and 24),
  project_id uuid references public.projects (id) on delete set null,
  summary text not null,
  created_at timestamptz not null default now()
);

create table public.renewals (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients (id) on delete cascade,
  item text not null default 'domain' check (item in ('domain', 'hosting', 'ssl', 'amc', 'email', 'other')),
  name text not null,
  provider text,
  expires_on date not null,
  amount numeric(12,2),
  auto_renew boolean not null default false,
  notes text,
  created_at timestamptz not null default now()
);

create table public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'other' check (category in ('id_proof', 'agreement', 'nda', 'offer_letter', 'certificate', 'bill', 'other')),
  person_id uuid references public.people (id) on delete cascade,
  client_id uuid references public.clients (id) on delete cascade,
  project_id uuid references public.projects (id) on delete set null,
  file_path text not null,
  created_at timestamptz not null default now()
);

-- ───────────────────────── Activity log ─────────────────────────

create table public.activity_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  actor uuid,
  actor_email text,
  table_name text not null,
  row_id text,
  action text not null,
  label text
);

create or replace function public.log_activity()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  rec jsonb := case when tg_op = 'DELETE' then to_jsonb(old) else to_jsonb(new) end;
begin
  insert into public.activity_log (actor, actor_email, table_name, row_id, action, label)
  values (
    auth.uid(),
    (select email from public.profiles where id = auth.uid()),
    tg_table_name,
    rec ->> 'id',
    lower(tg_op),
    coalesce(rec ->> 'number', rec ->> 'title', rec ->> 'name', rec ->> 'full_name', rec ->> 'email', rec ->> 'summary', rec ->> 'receipt_number')
  );
  return null;
end;
$$;

-- ───────────────────────── Triggers ─────────────────────────

create trigger gate_signup before insert on auth.users for each row execute function public.gate_signup();
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
create trigger payments_sync after insert or update or delete on public.payments for each row execute function public.sync_invoice_paid();

do $$
declare t text;
begin
  foreach t in array array['clients','leads','projects','quotations','invoices','payments','expenses','people',
                           'attendance','leaves','payslips','tasks','work_logs','renewals','documents',
                           'team_invites','org_settings','profiles']
  loop
    execute format('create trigger log_%1$s after insert or update or delete on public.%1$I for each row execute function public.log_activity()', t);
  end loop;
end $$;

-- ───────────────────────── Row Level Security ─────────────────────────

do $$
declare t text;
begin
  foreach t in array array['profiles','team_invites','org_settings','clients','leads','projects','doc_counters',
                           'quotations','invoices','payments','expenses','people','attendance','leaves','payslips',
                           'tasks','work_logs','renewals','documents','activity_log']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    -- Admins can do everything everywhere.
    execute format('create policy "Admins manage %1$s" on public.%1$I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- The log is append-only from triggers: nobody edits or deletes it through the API.
revoke insert, update, delete on public.activity_log from authenticated;
revoke insert, update, delete on public.doc_counters from authenticated;

-- Members: their own profile, company details (for documents), and their own records.
create policy "Members read own profile" on public.profiles for select to authenticated using (id = auth.uid());
create policy "Members read company details" on public.org_settings for select to authenticated using (public.is_member());
create policy "Members read own person record" on public.people for select to authenticated using (profile_id = auth.uid());
create policy "Members read own attendance" on public.attendance for select to authenticated using (person_id = public.my_person_id());
create policy "Members read own leaves" on public.leaves for select to authenticated using (person_id = public.my_person_id());
create policy "Members request leave" on public.leaves for insert to authenticated
  with check (person_id = public.my_person_id() and status = 'pending');
create policy "Members read own payslips" on public.payslips for select to authenticated using (person_id = public.my_person_id());
create policy "Members read own tasks" on public.tasks for select to authenticated using (assignee = auth.uid());
create policy "Members update own tasks" on public.tasks for update to authenticated
  using (assignee = auth.uid()) with check (assignee = auth.uid());
create policy "Members read projects they work on" on public.projects for select to authenticated
  using (exists (select 1 from public.tasks where tasks.project_id = projects.id and tasks.assignee = auth.uid()));
create policy "Members manage own work logs" on public.work_logs for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Members read own documents" on public.documents for select to authenticated using (person_id = public.my_person_id());

-- Members may only move their task status, not reassign or re-rate it.
create or replace function public.guard_member_task_update()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if not public.is_admin() then
    new.title := old.title; new.description := old.description; new.assignee := old.assignee;
    new.project_id := old.project_id; new.priority := old.priority; new.due_date := old.due_date;
    new.rating := old.rating;
  end if;
  return new;
end;
$$;
create trigger tasks_guard before update on public.tasks for each row execute function public.guard_member_task_update();

-- Members may not change their own role or active flag.
create or replace function public.guard_profile_update()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  if not public.is_admin() then
    new.role := old.role; new.active := old.active; new.email := old.email;
  end if;
  return new;
end;
$$;
create trigger profiles_guard before update on public.profiles for each row execute function public.guard_profile_update();

grant execute on function public.next_doc_number(text, date) to authenticated;
revoke execute on function public.next_doc_number(text, date) from anon, public;

-- ───────────────────────── File storage ─────────────────────────
-- Private bucket "files". Paths: people/<person_id>/..., clients/<client_id>/..., expenses/...

insert into storage.buckets (id, name, public, file_size_limit)
values ('files', 'files', false, 20971520)
on conflict (id) do nothing;

create policy "Admins manage files" on storage.objects for all to authenticated
  using (bucket_id = 'files' and public.is_admin())
  with check (bucket_id = 'files' and public.is_admin());

create policy "Members read their own files" on storage.objects for select to authenticated
  using (bucket_id = 'files' and (storage.foldername(name))[1] = 'people'
         and (storage.foldername(name))[2] = public.my_person_id()::text);

-- ───────────────────────── Handy indexes ─────────────────────────
create index on public.invoices (client_id);
create index on public.invoices (issue_date);
create index on public.quotations (client_id);
create index on public.payments (invoice_id);
create index on public.tasks (assignee);
create index on public.tasks (project_id);
create index on public.work_logs (user_id, log_date);
create index on public.attendance (day);
create index on public.renewals (expires_on);
create index on public.activity_log (at desc);
