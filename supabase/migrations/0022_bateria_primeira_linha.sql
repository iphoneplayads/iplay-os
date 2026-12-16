-- iPlay Rio — Migration 0022: bateria "Primeira linha" no catálogo
-- (agendamento + páginas de serviço).
--
-- Contexto: a campanha iplayrio.com/campanha tem duas opções de bateria —
-- "Premium homologada Anatel" (6 meses, entrou na 0021) e "Primeira
-- linha", que ficou de fora porque a garantia não estava confirmada e
-- service_options exige warranty_months. Guilherme confirmou em
-- 2026-12-16: garantia da Primeira linha = 3 meses, e mandou incluir.
-- Preços conferidos ao vivo em 2026-12-16 na tabela da campanha
-- (iplayrio.com/campanha/sites/troca-bateria-iphone-rj/), coluna
-- Primeira linha: Pix e 10x no cartão.
--
-- O que faz (idempotente, transacional, sem DROP, sem apagar histórico):
--  1. Cria/garante a opção "Primeira linha" (3 meses, sort_order 2) no
--     serviço troca-de-bateria do tenant iplay.
--  2. Upsert de preços dos 20 modelos com preço na campanha (XR ao
--     15 Pro Max): price = pix_price = Pix; card_price = 10x parcela;
--     card_price_custom = true (valor manual da campanha, nunca +11%);
--     installment_count = 10.
--  3. Linhas 16 e 17 seguem "sob consulta": nenhum preço é criado e
--     qualquer preço ativo de Primeira linha nessas linhas é desativado.
-- Não toca outras opções nem outros serviços.
--
-- Tenant: companies.slug = 'iplay'. Se a empresa/serviço/modelos não
-- existirem, a migration falha com exceção explícita em vez de gravar
-- pela metade (transação única).

begin;

do $$
declare
  v_company uuid;
  v_battery uuid;
begin
  select id into v_company from public.companies where slug = 'iplay' limit 1;
  if v_company is null then
    raise exception 'Empresa slug=iplay não encontrada — migration abortada';
  end if;

  select id into v_battery from public.services
   where company_id = v_company and slug = 'troca-de-bateria' limit 1;
  if v_battery is null then
    raise exception 'Serviço troca-de-bateria não encontrado — migration abortada';
  end if;

  -- modelos obrigatórios (20 com preço na campanha)
  if (select count(*) from public.device_models
      where company_id = v_company
        and name in ('iPhone 15 Pro Max','iPhone 15 Pro','iPhone 15 Plus','iPhone 15',
                     'iPhone 14 Pro Max','iPhone 14 Pro','iPhone 14 Plus','iPhone 14',
                     'iPhone 13 Pro Max','iPhone 13 Pro','iPhone 13 mini','iPhone 13',
                     'iPhone 12 Pro Max','iPhone 12 Pro','iPhone 12 mini','iPhone 12',
                     'iPhone 11 Pro Max','iPhone 11 Pro','iPhone 11','iPhone XR')) < 20 then
    raise exception 'Modelos de bateria da campanha não encontrados — migration abortada';
  end if;

  -- 1. opção Primeira linha (garantia 3 meses, confirmada por Guilherme)
  insert into public.service_options (company_id, service_id, name, badge, warranty_months, active, sort_order, description)
  select v_company, v_battery, 'Primeira linha', null, 3, true, 2,
         'Bateria Primeira linha, com 3 meses de garantia.'
  where not exists (
    select 1 from public.service_options
     where company_id = v_company and service_id = v_battery
       and name = 'Primeira linha'
  );
  update public.service_options
     set warranty_months = 3, active = true, sort_order = 2
   where company_id = v_company and service_id = v_battery
     and name = 'Primeira linha';
end $$;

-- 2. upsert de preços da campanha (Primeira linha)
with campaign(model_name, pix, card_total, installment_count, installment_price) as (
  values
    ('iPhone 15 Pro Max',547.00,600.00,10,60.00),
    ('iPhone 15 Pro',547.00,600.00,10,60.00),
    ('iPhone 15 Plus',547.00,600.00,10,60.00),
    ('iPhone 15',547.00,600.00,10,60.00),
    ('iPhone 14 Pro Max',447.00,500.00,10,50.00),
    ('iPhone 14 Pro',437.00,500.00,10,50.00),
    ('iPhone 14 Plus',437.00,500.00,10,50.00),
    ('iPhone 14',397.00,450.00,10,45.00),
    ('iPhone 13 Pro Max',397.00,450.00,10,45.00),
    ('iPhone 13 Pro',397.00,450.00,10,45.00),
    ('iPhone 13 mini',387.00,450.00,10,45.00),
    ('iPhone 13',387.00,450.00,10,45.00),
    ('iPhone 12 Pro Max',347.00,400.00,10,40.00),
    ('iPhone 12 Pro',347.00,400.00,10,40.00),
    ('iPhone 12 mini',317.00,350.00,10,35.00),
    ('iPhone 12',317.00,350.00,10,35.00),
    ('iPhone 11 Pro Max',347.00,400.00,10,40.00),
    ('iPhone 11 Pro',347.00,400.00,10,40.00),
    ('iPhone 11',247.00,250.00,10,25.00),
    ('iPhone XR',247.00,250.00,10,25.00)
),
resolved as (
  select c.*,
         co.id as company_id,
         m.id as model_id,
         s.id as service_id,
         o.id as option_id
    from campaign c
    join public.companies co on co.slug = 'iplay'
    join public.device_models m on m.company_id = co.id and m.name = c.model_name
    join public.services s on s.company_id = co.id and s.slug = 'troca-de-bateria'
    join public.service_options o
      on o.company_id = co.id and o.service_id = s.id and o.name = 'Primeira linha'
)
-- 2a. atualiza linhas existentes
update public.prices p
   set price = r.pix,
       pix_price = r.pix,
       card_price = r.card_total,
       card_price_custom = true,
       installment_count = r.installment_count,
       installment_price = r.installment_price,
       active = true,
       updated_at = now()
  from resolved r
 where p.company_id = r.company_id
   and p.model_id = r.model_id
   and p.service_id = r.service_id
   and p.service_option_id = r.option_id;

with campaign(model_name, pix, card_total, installment_count, installment_price) as (
  values
    ('iPhone 15 Pro Max',547.00,600.00,10,60.00),
    ('iPhone 15 Pro',547.00,600.00,10,60.00),
    ('iPhone 15 Plus',547.00,600.00,10,60.00),
    ('iPhone 15',547.00,600.00,10,60.00),
    ('iPhone 14 Pro Max',447.00,500.00,10,50.00),
    ('iPhone 14 Pro',437.00,500.00,10,50.00),
    ('iPhone 14 Plus',437.00,500.00,10,50.00),
    ('iPhone 14',397.00,450.00,10,45.00),
    ('iPhone 13 Pro Max',397.00,450.00,10,45.00),
    ('iPhone 13 Pro',397.00,450.00,10,45.00),
    ('iPhone 13 mini',387.00,450.00,10,45.00),
    ('iPhone 13',387.00,450.00,10,45.00),
    ('iPhone 12 Pro Max',347.00,400.00,10,40.00),
    ('iPhone 12 Pro',347.00,400.00,10,40.00),
    ('iPhone 12 mini',317.00,350.00,10,35.00),
    ('iPhone 12',317.00,350.00,10,35.00),
    ('iPhone 11 Pro Max',347.00,400.00,10,40.00),
    ('iPhone 11 Pro',347.00,400.00,10,40.00),
    ('iPhone 11',247.00,250.00,10,25.00),
    ('iPhone XR',247.00,250.00,10,25.00)
),
resolved as (
  select c.*,
         co.id as company_id,
         m.id as model_id,
         s.id as service_id,
         o.id as option_id
    from campaign c
    join public.companies co on co.slug = 'iplay'
    join public.device_models m on m.company_id = co.id and m.name = c.model_name
    join public.services s on s.company_id = co.id and s.slug = 'troca-de-bateria'
    join public.service_options o
      on o.company_id = co.id and o.service_id = s.id and o.name = 'Primeira linha'
)
-- 2b. insere as que ainda não existem
insert into public.prices (
  company_id, model_id, service_id, service_option_id,
  price, pix_price, card_price, card_price_custom,
  installment_count, installment_price, active
)
select r.company_id, r.model_id, r.service_id, r.option_id,
       r.pix, r.pix, r.card_total, true,
       r.installment_count, r.installment_price, true
  from resolved r
 where not exists (
   select 1 from public.prices p
    where p.company_id = r.company_id
      and p.model_id = r.model_id
      and p.service_id = r.service_id
      and p.service_option_id = r.option_id
 );

-- 3. linhas 16 e 17: "sob consulta" na campanha => sem preço ativo
update public.prices p
   set active = false, updated_at = now()
  from public.companies co, public.device_models m, public.services s,
       public.service_options o
 where co.slug = 'iplay'
   and p.company_id = co.id
   and m.company_id = co.id and p.model_id = m.id
   and s.company_id = co.id and p.service_id = s.id
   and s.slug = 'troca-de-bateria'
   and o.company_id = co.id and o.service_id = s.id
   and o.name = 'Primeira linha'
   and p.service_option_id = o.id
   and m.family in ('16','17')
   and p.active = true;

commit;

-- Conferência rápida (rodar depois, fora da transação):
-- select m.name, o.name, o.warranty_months, p.pix_price, p.card_price,
--        p.installment_count, p.installment_price, p.active
--   from public.prices p
--   join public.companies co on co.id = p.company_id and co.slug = 'iplay'
--   join public.device_models m on m.id = p.model_id
--   join public.services s on s.id = p.service_id and s.slug = 'troca-de-bateria'
--   join public.service_options o on o.id = p.service_option_id
--  where o.name = 'Primeira linha'
--  order by m.sort_order;
-- Esperado: 20 linhas ativas, Pix de R$ 247 (11/XR) a R$ 547 (linha 15),
-- garantia 3 meses, nenhuma linha 16/17 ativa.
