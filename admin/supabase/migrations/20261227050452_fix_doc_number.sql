-- Fix: the local variable "fy" clashed with doc_counters.fy ("column reference fy is ambiguous").
-- Same behaviour, variables renamed with a v_ prefix.
create or replace function public.next_doc_number(p_kind text, p_date date default current_date)
returns text language plpgsql security definer set search_path = ''
as $$
declare
  v_year int := extract(year from p_date)::int;
  v_start int := case when extract(month from p_date) >= 4 then v_year else v_year - 1 end;
  v_fy text := lpad((v_start % 100)::text, 2, '0') || '-' || lpad(((v_start + 1) % 100)::text, 2, '0');
  v_prefix text;
  v_no int;
begin
  if not public.is_admin() then raise exception 'Only admins can issue document numbers'; end if;
  select case p_kind
           when 'invoice' then invoice_prefix
           when 'proforma' then invoice_prefix || '-PF'
           when 'quote' then quote_prefix
           when 'credit_note' then credit_prefix
           when 'receipt' then receipt_prefix
         end
    into v_prefix from public.org_settings where id = 1;
  if v_prefix is null then raise exception 'Unknown document kind %', p_kind; end if;
  insert into public.doc_counters as c (kind, fy, last_no) values (p_kind, v_fy, 1)
  on conflict (kind, fy) do update set last_no = c.last_no + 1
  returning c.last_no into v_no;
  return v_prefix || '/' || v_fy || '/' || lpad(v_no::text, 4, '0');
end;
$$;

revoke execute on function public.next_doc_number(text, date) from anon, public;
grant execute on function public.next_doc_number(text, date) to authenticated;
