-- iPlay Rio — Migration 0021: igualar preços do catálogo (agendamento + páginas
-- de serviço) aos preços oficiais da campanha iplayrio.com/campanha
-- (autorizado por Guilherme em 2026-12-10; conferência ao vivo no mesmo dia).
--
-- O que faz (idempotente, sem DROP, sem apagar histórico):
--  1. Cria o modelo iPhone XR se não existir (campanha tem tela/bateria dele).
--  2. Garante as opções: tela Premium/Pro/Original Remanufaturada e bateria
--     "Premium homologada Anatel" (6 meses). A opção antiga de bateria
--     ("Bateria Premium"/"Premium") é renomeada para o nome da campanha,
--     preservando o id e os preços ligados a ela.
--     A segunda opção da campanha ("Primeira linha") NÃO entra aqui: a
--     garantia dela não foi confirmada na campanha e service_options exige
--     warranty_months — pendência registrada, sem inventar garantia.
--  3. Upsert de preços (tela 81 combinações com preço, bateria 20 modelos,
--     vidro traseiro 23 modelos): price = pix_price = Pix da campanha;
--     card_price = total no cartão da campanha (tela/bateria = 10x parcela;
--     vidro traseiro = total em 2x-9x conforme a campanha);
--     card_price_custom = true (valor manual da campanha, nunca +11%);
--     installment_count/installment_price conforme a campanha.
--  4. Desativa (active=false, sem apagar) os preços que a campanha marca
--     como "sob consulta": tela iPhone 17 Air e XR Original Remanufaturada,
--     bateria linhas 16 e 17, vidro traseiro linha 17.
--  5. Vidro frontal NÃO é tocado (campanha não tem tabela desse serviço).
--
-- Tenant: companies.slug = 'iplay'. Se a empresa/serviços não existirem,
-- a migration falha com exceção explícita em vez de gravar pela metade
-- (transação única).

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

  -- serviços obrigatórios
  if (select count(*) from public.services
      where company_id = v_company
        and slug in ('troca-de-tela','troca-de-bateria','troca-de-vidro-traseiro')) < 3 then
    raise exception 'Serviços troca-de-tela/troca-de-bateria/troca-de-vidro-traseiro não encontrados — migration abortada';
  end if;

  -- 1. modelo XR
  insert into public.device_models (company_id, name, family, year, active, sort_order)
  select v_company, 'iPhone XR', 'XR', 2018, true,
         coalesce((select max(sort_order) from public.device_models where company_id = v_company), 0) + 1
  where not exists (
    select 1 from public.device_models where company_id = v_company and name = 'iPhone XR'
  );
  update public.device_models set active = true
   where company_id = v_company and name = 'iPhone XR';

  -- 2a. opções de tela (garantias da campanha)
  insert into public.service_options (company_id, service_id, name, badge, warranty_months, active, sort_order)
  select v_company, s.id, o.name, o.badge, o.warranty, true, o.sort
    from public.services s
    cross join (values
      ('Premium', null::text, 3, 1),
      ('Pro', 'MAIS ESCOLHIDA', 12, 2),
      ('Original Remanufaturada', null::text, 12, 3)
    ) as o(name, badge, warranty, sort)
   where s.company_id = v_company and s.slug = 'troca-de-tela'
     and not exists (
       select 1 from public.service_options so
        where so.company_id = v_company and so.service_id = s.id and so.name = o.name
     );
  update public.service_options so
     set warranty_months = case so.name when 'Premium' then 3 else 12 end,
         active = true
    from public.services s
   where so.company_id = v_company and so.service_id = s.id
     and s.company_id = v_company and s.slug = 'troca-de-tela'
     and so.name in ('Premium','Pro','Original Remanufaturada');

  -- 2b. opção de bateria: renomear a existente para o nome da campanha
  select id into v_battery from public.services
   where company_id = v_company and slug = 'troca-de-bateria' limit 1;

  update public.service_options
     set name = 'Premium homologada Anatel', warranty_months = 6, active = true, sort_order = 1
   where company_id = v_company and service_id = v_battery
     and name in ('Bateria Premium','Premium')
     and not exists (
       select 1 from public.service_options
        where company_id = v_company and service_id = v_battery
          and name = 'Premium homologada Anatel'
     );

  insert into public.service_options (company_id, service_id, name, badge, warranty_months, active, sort_order, description)
  select v_company, v_battery, 'Premium homologada Anatel', null, 6, true, 1,
         'Bateria Premium homologada pela Anatel, com 6 meses de garantia.'
  where not exists (
    select 1 from public.service_options
     where company_id = v_company and service_id = v_battery
       and name = 'Premium homologada Anatel'
  );
  update public.service_options
     set warranty_months = 6, active = true
   where company_id = v_company and service_id = v_battery
     and name = 'Premium homologada Anatel';
end $$;

-- 3. upsert de preços da campanha
with campaign(model_name, service_slug, option_name, pix, card_total, installment_count, installment_price) as (
  values
    ('iPhone 17 Pro Max','troca-de-tela','Premium',1197.00,1350.00,10,135.00),
    ('iPhone 17 Pro Max','troca-de-tela','Pro',1997.00,2200.00,10,220.00),
    ('iPhone 17 Pro Max','troca-de-tela','Original Remanufaturada',2560.00,3550.00,10,355.00),
    ('iPhone 17 Pro','troca-de-tela','Premium',897.00,1000.00,10,100.00),
    ('iPhone 17 Pro','troca-de-tela','Pro',1497.00,1650.00,10,165.00),
    ('iPhone 17 Pro','troca-de-tela','Original Remanufaturada',2160.00,2990.00,10,299.00),
    ('iPhone 17','troca-de-tela','Premium',847.00,950.00,10,95.00),
    ('iPhone 17','troca-de-tela','Pro',1397.00,1550.00,10,155.00),
    ('iPhone 17','troca-de-tela','Original Remanufaturada',1920.00,2660.00,10,266.00),
    ('iPhone 16 Pro Max','troca-de-tela','Premium',997.00,1100.00,10,110.00),
    ('iPhone 16 Pro Max','troca-de-tela','Pro',1797.00,2000.00,10,200.00),
    ('iPhone 16 Pro Max','troca-de-tela','Original Remanufaturada',2320.00,3220.00,10,322.00),
    ('iPhone 16 Pro','troca-de-tela','Premium',887.00,1000.00,10,100.00),
    ('iPhone 16 Pro','troca-de-tela','Pro',1447.00,1600.00,10,160.00),
    ('iPhone 16 Pro','troca-de-tela','Original Remanufaturada',2240.00,3100.00,10,310.00),
    ('iPhone 16 Plus','troca-de-tela','Premium',797.00,900.00,10,90.00),
    ('iPhone 16 Plus','troca-de-tela','Pro',1297.00,1450.00,10,145.00),
    ('iPhone 16 Plus','troca-de-tela','Original Remanufaturada',2240.00,3100.00,10,310.00),
    ('iPhone 16','troca-de-tela','Premium',747.00,850.00,10,85.00),
    ('iPhone 16','troca-de-tela','Pro',1247.00,1400.00,10,140.00),
    ('iPhone 16','troca-de-tela','Original Remanufaturada',1840.00,2550.00,10,255.00),
    ('iPhone 15 Pro Max','troca-de-tela','Premium',947.00,1050.00,10,105.00),
    ('iPhone 15 Pro Max','troca-de-tela','Pro',1397.00,1550.00,10,155.00),
    ('iPhone 15 Pro Max','troca-de-tela','Original Remanufaturada',2160.00,2990.00,10,299.00),
    ('iPhone 15 Pro','troca-de-tela','Premium',897.00,1000.00,10,100.00),
    ('iPhone 15 Pro','troca-de-tela','Pro',1347.00,1500.00,10,150.00),
    ('iPhone 15 Pro','troca-de-tela','Original Remanufaturada',2080.00,2880.00,10,288.00),
    ('iPhone 15 Plus','troca-de-tela','Premium',797.00,900.00,10,90.00),
    ('iPhone 15 Plus','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 15 Plus','troca-de-tela','Original Remanufaturada',1520.00,2110.00,10,211.00),
    ('iPhone 15','troca-de-tela','Premium',697.00,750.00,10,75.00),
    ('iPhone 15','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 15','troca-de-tela','Original Remanufaturada',1200.00,1660.00,10,166.00),
    ('iPhone 14 Pro Max','troca-de-tela','Premium',997.00,1100.00,10,110.00),
    ('iPhone 14 Pro Max','troca-de-tela','Pro',1297.00,1450.00,10,145.00),
    ('iPhone 14 Pro Max','troca-de-tela','Original Remanufaturada',1360.00,1880.00,10,188.00),
    ('iPhone 14 Pro','troca-de-tela','Premium',897.00,1000.00,10,100.00),
    ('iPhone 14 Pro','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 14 Pro','troca-de-tela','Original Remanufaturada',1520.00,2110.00,10,211.00),
    ('iPhone 14 Plus','troca-de-tela','Premium',797.00,900.00,10,90.00),
    ('iPhone 14 Plus','troca-de-tela','Pro',1097.00,1200.00,10,120.00),
    ('iPhone 14 Plus','troca-de-tela','Original Remanufaturada',1280.00,1770.00,10,177.00),
    ('iPhone 14','troca-de-tela','Premium',647.00,700.00,10,70.00),
    ('iPhone 14','troca-de-tela','Pro',797.00,900.00,10,90.00),
    ('iPhone 14','troca-de-tela','Original Remanufaturada',960.00,1330.00,10,133.00),
    ('iPhone 13 Pro Max','troca-de-tela','Premium',697.00,750.00,10,75.00),
    ('iPhone 13 Pro Max','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 13 Pro Max','troca-de-tela','Original Remanufaturada',1360.00,1880.00,10,188.00),
    ('iPhone 13 Pro','troca-de-tela','Premium',647.00,700.00,10,70.00),
    ('iPhone 13 Pro','troca-de-tela','Pro',1147.00,1250.00,10,125.00),
    ('iPhone 13 Pro','troca-de-tela','Original Remanufaturada',1280.00,1770.00,10,177.00),
    ('iPhone 13 mini','troca-de-tela','Premium',597.00,650.00,10,65.00),
    ('iPhone 13 mini','troca-de-tela','Pro',797.00,900.00,10,90.00),
    ('iPhone 13 mini','troca-de-tela','Original Remanufaturada',960.00,1330.00,10,133.00),
    ('iPhone 13','troca-de-tela','Premium',497.00,550.00,10,55.00),
    ('iPhone 13','troca-de-tela','Pro',697.00,750.00,10,75.00),
    ('iPhone 13','troca-de-tela','Original Remanufaturada',960.00,1330.00,10,133.00),
    ('iPhone 12 Pro Max','troca-de-tela','Premium',697.00,750.00,10,75.00),
    ('iPhone 12 Pro Max','troca-de-tela','Pro',847.00,950.00,10,95.00),
    ('iPhone 12 Pro Max','troca-de-tela','Original Remanufaturada',1040.00,1440.00,10,144.00),
    ('iPhone 12 Pro','troca-de-tela','Premium',497.00,550.00,10,55.00),
    ('iPhone 12 Pro','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 12 Pro','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 12 mini','troca-de-tela','Premium',597.00,650.00,10,65.00),
    ('iPhone 12 mini','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 12 mini','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 12','troca-de-tela','Premium',397.00,450.00,10,45.00),
    ('iPhone 12','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 12','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 11 Pro Max','troca-de-tela','Premium',427.00,450.00,10,45.00),
    ('iPhone 11 Pro Max','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 11 Pro Max','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 11 Pro','troca-de-tela','Premium',397.00,450.00,10,45.00),
    ('iPhone 11 Pro','troca-de-tela','Pro',597.00,650.00,10,65.00),
    ('iPhone 11 Pro','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 11','troca-de-tela','Premium',297.00,350.00,10,35.00),
    ('iPhone 11','troca-de-tela','Pro',347.00,400.00,10,40.00),
    ('iPhone 11','troca-de-tela','Original Remanufaturada',400.00,550.00,10,55.00),
    ('iPhone XR','troca-de-tela','Premium',297.00,350.00,10,35.00),
    ('iPhone XR','troca-de-tela','Pro',347.00,400.00,10,40.00),
    ('iPhone 15 Pro Max','troca-de-bateria','Premium homologada Anatel',647.00,700.00,10,70.00),
    ('iPhone 15 Pro','troca-de-bateria','Premium homologada Anatel',647.00,700.00,10,70.00),
    ('iPhone 15 Plus','troca-de-bateria','Premium homologada Anatel',597.00,650.00,10,65.00),
    ('iPhone 15','troca-de-bateria','Premium homologada Anatel',597.00,650.00,10,65.00),
    ('iPhone 14 Pro Max','troca-de-bateria','Premium homologada Anatel',497.00,550.00,10,55.00),
    ('iPhone 14 Pro','troca-de-bateria','Premium homologada Anatel',487.00,550.00,10,55.00),
    ('iPhone 14 Plus','troca-de-bateria','Premium homologada Anatel',487.00,550.00,10,55.00),
    ('iPhone 14','troca-de-bateria','Premium homologada Anatel',447.00,500.00,10,50.00),
    ('iPhone 13 Pro Max','troca-de-bateria','Premium homologada Anatel',447.00,500.00,10,50.00),
    ('iPhone 13 Pro','troca-de-bateria','Premium homologada Anatel',427.00,450.00,10,45.00),
    ('iPhone 13 mini','troca-de-bateria','Premium homologada Anatel',397.00,450.00,10,45.00),
    ('iPhone 13','troca-de-bateria','Premium homologada Anatel',397.00,450.00,10,45.00),
    ('iPhone 12 Pro Max','troca-de-bateria','Premium homologada Anatel',397.00,450.00,10,45.00),
    ('iPhone 12 Pro','troca-de-bateria','Premium homologada Anatel',387.00,450.00,10,45.00),
    ('iPhone 12 mini','troca-de-bateria','Premium homologada Anatel',347.00,400.00,10,40.00),
    ('iPhone 12','troca-de-bateria','Premium homologada Anatel',347.00,400.00,10,40.00),
    ('iPhone 11 Pro Max','troca-de-bateria','Premium homologada Anatel',377.00,400.00,10,40.00),
    ('iPhone 11 Pro','troca-de-bateria','Premium homologada Anatel',367.00,400.00,10,40.00),
    ('iPhone 11','troca-de-bateria','Premium homologada Anatel',297.00,350.00,10,35.00),
    ('iPhone XR','troca-de-bateria','Premium homologada Anatel',297.00,350.00,10,35.00),
    ('iPhone 16 Pro Max','troca-de-vidro-traseiro',null,890.00,989.90,9,109.99),
    ('iPhone 16 Pro','troca-de-vidro-traseiro',null,890.00,989.90,9,109.99),
    ('iPhone 16 Plus','troca-de-vidro-traseiro',null,800.00,889.90,8,111.24),
    ('iPhone 16','troca-de-vidro-traseiro',null,800.00,889.90,8,111.24),
    ('iPhone 15 Pro Max','troca-de-vidro-traseiro',null,710.00,789.90,7,112.84),
    ('iPhone 15 Pro','troca-de-vidro-traseiro',null,710.00,789.90,7,112.84),
    ('iPhone 15 Plus','troca-de-vidro-traseiro',null,620.00,689.90,6,114.98),
    ('iPhone 15','troca-de-vidro-traseiro',null,620.00,689.90,6,114.98),
    ('iPhone 14 Pro Max','troca-de-vidro-traseiro',null,530.00,589.90,5,117.98),
    ('iPhone 14 Pro','troca-de-vidro-traseiro',null,530.00,589.90,5,117.98),
    ('iPhone 14 Plus','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 14','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 13 Pro Max','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 13 Pro','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 13 mini','troca-de-vidro-traseiro',null,350.00,389.90,3,129.97),
    ('iPhone 13','troca-de-vidro-traseiro',null,350.00,389.90,3,129.97),
    ('iPhone 12 Pro Max','troca-de-vidro-traseiro',null,390.00,439.90,4,109.97),
    ('iPhone 12 Pro','troca-de-vidro-traseiro',null,390.00,439.90,4,109.97),
    ('iPhone 12 mini','troca-de-vidro-traseiro',null,390.00,389.90,4,97.47),
    ('iPhone 12','troca-de-vidro-traseiro',null,300.00,339.90,3,113.30),
    ('iPhone 11 Pro Max','troca-de-vidro-traseiro',null,290.00,319.90,3,106.63),
    ('iPhone 11 Pro','troca-de-vidro-traseiro',null,300.00,339.90,3,113.30),
    ('iPhone 11','troca-de-vidro-traseiro',null,260.00,289.90,2,144.95)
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
    join public.services s on s.company_id = co.id and s.slug = c.service_slug
    left join public.service_options o
      on o.company_id = co.id and o.service_id = s.id and o.name = c.option_name
)
-- 3a. atualiza linhas existentes (inclui service_option_id null do vidro traseiro)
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
   and p.service_option_id is not distinct from r.option_id;

with campaign(model_name, service_slug, option_name, pix, card_total, installment_count, installment_price) as (
  values
    ('iPhone 17 Pro Max','troca-de-tela','Premium',1197.00,1350.00,10,135.00),
    ('iPhone 17 Pro Max','troca-de-tela','Pro',1997.00,2200.00,10,220.00),
    ('iPhone 17 Pro Max','troca-de-tela','Original Remanufaturada',2560.00,3550.00,10,355.00),
    ('iPhone 17 Pro','troca-de-tela','Premium',897.00,1000.00,10,100.00),
    ('iPhone 17 Pro','troca-de-tela','Pro',1497.00,1650.00,10,165.00),
    ('iPhone 17 Pro','troca-de-tela','Original Remanufaturada',2160.00,2990.00,10,299.00),
    ('iPhone 17','troca-de-tela','Premium',847.00,950.00,10,95.00),
    ('iPhone 17','troca-de-tela','Pro',1397.00,1550.00,10,155.00),
    ('iPhone 17','troca-de-tela','Original Remanufaturada',1920.00,2660.00,10,266.00),
    ('iPhone 16 Pro Max','troca-de-tela','Premium',997.00,1100.00,10,110.00),
    ('iPhone 16 Pro Max','troca-de-tela','Pro',1797.00,2000.00,10,200.00),
    ('iPhone 16 Pro Max','troca-de-tela','Original Remanufaturada',2320.00,3220.00,10,322.00),
    ('iPhone 16 Pro','troca-de-tela','Premium',887.00,1000.00,10,100.00),
    ('iPhone 16 Pro','troca-de-tela','Pro',1447.00,1600.00,10,160.00),
    ('iPhone 16 Pro','troca-de-tela','Original Remanufaturada',2240.00,3100.00,10,310.00),
    ('iPhone 16 Plus','troca-de-tela','Premium',797.00,900.00,10,90.00),
    ('iPhone 16 Plus','troca-de-tela','Pro',1297.00,1450.00,10,145.00),
    ('iPhone 16 Plus','troca-de-tela','Original Remanufaturada',2240.00,3100.00,10,310.00),
    ('iPhone 16','troca-de-tela','Premium',747.00,850.00,10,85.00),
    ('iPhone 16','troca-de-tela','Pro',1247.00,1400.00,10,140.00),
    ('iPhone 16','troca-de-tela','Original Remanufaturada',1840.00,2550.00,10,255.00),
    ('iPhone 15 Pro Max','troca-de-tela','Premium',947.00,1050.00,10,105.00),
    ('iPhone 15 Pro Max','troca-de-tela','Pro',1397.00,1550.00,10,155.00),
    ('iPhone 15 Pro Max','troca-de-tela','Original Remanufaturada',2160.00,2990.00,10,299.00),
    ('iPhone 15 Pro','troca-de-tela','Premium',897.00,1000.00,10,100.00),
    ('iPhone 15 Pro','troca-de-tela','Pro',1347.00,1500.00,10,150.00),
    ('iPhone 15 Pro','troca-de-tela','Original Remanufaturada',2080.00,2880.00,10,288.00),
    ('iPhone 15 Plus','troca-de-tela','Premium',797.00,900.00,10,90.00),
    ('iPhone 15 Plus','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 15 Plus','troca-de-tela','Original Remanufaturada',1520.00,2110.00,10,211.00),
    ('iPhone 15','troca-de-tela','Premium',697.00,750.00,10,75.00),
    ('iPhone 15','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 15','troca-de-tela','Original Remanufaturada',1200.00,1660.00,10,166.00),
    ('iPhone 14 Pro Max','troca-de-tela','Premium',997.00,1100.00,10,110.00),
    ('iPhone 14 Pro Max','troca-de-tela','Pro',1297.00,1450.00,10,145.00),
    ('iPhone 14 Pro Max','troca-de-tela','Original Remanufaturada',1360.00,1880.00,10,188.00),
    ('iPhone 14 Pro','troca-de-tela','Premium',897.00,1000.00,10,100.00),
    ('iPhone 14 Pro','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 14 Pro','troca-de-tela','Original Remanufaturada',1520.00,2110.00,10,211.00),
    ('iPhone 14 Plus','troca-de-tela','Premium',797.00,900.00,10,90.00),
    ('iPhone 14 Plus','troca-de-tela','Pro',1097.00,1200.00,10,120.00),
    ('iPhone 14 Plus','troca-de-tela','Original Remanufaturada',1280.00,1770.00,10,177.00),
    ('iPhone 14','troca-de-tela','Premium',647.00,700.00,10,70.00),
    ('iPhone 14','troca-de-tela','Pro',797.00,900.00,10,90.00),
    ('iPhone 14','troca-de-tela','Original Remanufaturada',960.00,1330.00,10,133.00),
    ('iPhone 13 Pro Max','troca-de-tela','Premium',697.00,750.00,10,75.00),
    ('iPhone 13 Pro Max','troca-de-tela','Pro',1197.00,1350.00,10,135.00),
    ('iPhone 13 Pro Max','troca-de-tela','Original Remanufaturada',1360.00,1880.00,10,188.00),
    ('iPhone 13 Pro','troca-de-tela','Premium',647.00,700.00,10,70.00),
    ('iPhone 13 Pro','troca-de-tela','Pro',1147.00,1250.00,10,125.00),
    ('iPhone 13 Pro','troca-de-tela','Original Remanufaturada',1280.00,1770.00,10,177.00),
    ('iPhone 13 mini','troca-de-tela','Premium',597.00,650.00,10,65.00),
    ('iPhone 13 mini','troca-de-tela','Pro',797.00,900.00,10,90.00),
    ('iPhone 13 mini','troca-de-tela','Original Remanufaturada',960.00,1330.00,10,133.00),
    ('iPhone 13','troca-de-tela','Premium',497.00,550.00,10,55.00),
    ('iPhone 13','troca-de-tela','Pro',697.00,750.00,10,75.00),
    ('iPhone 13','troca-de-tela','Original Remanufaturada',960.00,1330.00,10,133.00),
    ('iPhone 12 Pro Max','troca-de-tela','Premium',697.00,750.00,10,75.00),
    ('iPhone 12 Pro Max','troca-de-tela','Pro',847.00,950.00,10,95.00),
    ('iPhone 12 Pro Max','troca-de-tela','Original Remanufaturada',1040.00,1440.00,10,144.00),
    ('iPhone 12 Pro','troca-de-tela','Premium',497.00,550.00,10,55.00),
    ('iPhone 12 Pro','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 12 Pro','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 12 mini','troca-de-tela','Premium',597.00,650.00,10,65.00),
    ('iPhone 12 mini','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 12 mini','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 12','troca-de-tela','Premium',397.00,450.00,10,45.00),
    ('iPhone 12','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 12','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 11 Pro Max','troca-de-tela','Premium',427.00,450.00,10,45.00),
    ('iPhone 11 Pro Max','troca-de-tela','Pro',647.00,700.00,10,70.00),
    ('iPhone 11 Pro Max','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 11 Pro','troca-de-tela','Premium',397.00,450.00,10,45.00),
    ('iPhone 11 Pro','troca-de-tela','Pro',597.00,650.00,10,65.00),
    ('iPhone 11 Pro','troca-de-tela','Original Remanufaturada',720.00,1000.00,10,100.00),
    ('iPhone 11','troca-de-tela','Premium',297.00,350.00,10,35.00),
    ('iPhone 11','troca-de-tela','Pro',347.00,400.00,10,40.00),
    ('iPhone 11','troca-de-tela','Original Remanufaturada',400.00,550.00,10,55.00),
    ('iPhone XR','troca-de-tela','Premium',297.00,350.00,10,35.00),
    ('iPhone XR','troca-de-tela','Pro',347.00,400.00,10,40.00),
    ('iPhone 15 Pro Max','troca-de-bateria','Premium homologada Anatel',647.00,700.00,10,70.00),
    ('iPhone 15 Pro','troca-de-bateria','Premium homologada Anatel',647.00,700.00,10,70.00),
    ('iPhone 15 Plus','troca-de-bateria','Premium homologada Anatel',597.00,650.00,10,65.00),
    ('iPhone 15','troca-de-bateria','Premium homologada Anatel',597.00,650.00,10,65.00),
    ('iPhone 14 Pro Max','troca-de-bateria','Premium homologada Anatel',497.00,550.00,10,55.00),
    ('iPhone 14 Pro','troca-de-bateria','Premium homologada Anatel',487.00,550.00,10,55.00),
    ('iPhone 14 Plus','troca-de-bateria','Premium homologada Anatel',487.00,550.00,10,55.00),
    ('iPhone 14','troca-de-bateria','Premium homologada Anatel',447.00,500.00,10,50.00),
    ('iPhone 13 Pro Max','troca-de-bateria','Premium homologada Anatel',447.00,500.00,10,50.00),
    ('iPhone 13 Pro','troca-de-bateria','Premium homologada Anatel',427.00,450.00,10,45.00),
    ('iPhone 13 mini','troca-de-bateria','Premium homologada Anatel',397.00,450.00,10,45.00),
    ('iPhone 13','troca-de-bateria','Premium homologada Anatel',397.00,450.00,10,45.00),
    ('iPhone 12 Pro Max','troca-de-bateria','Premium homologada Anatel',397.00,450.00,10,45.00),
    ('iPhone 12 Pro','troca-de-bateria','Premium homologada Anatel',387.00,450.00,10,45.00),
    ('iPhone 12 mini','troca-de-bateria','Premium homologada Anatel',347.00,400.00,10,40.00),
    ('iPhone 12','troca-de-bateria','Premium homologada Anatel',347.00,400.00,10,40.00),
    ('iPhone 11 Pro Max','troca-de-bateria','Premium homologada Anatel',377.00,400.00,10,40.00),
    ('iPhone 11 Pro','troca-de-bateria','Premium homologada Anatel',367.00,400.00,10,40.00),
    ('iPhone 11','troca-de-bateria','Premium homologada Anatel',297.00,350.00,10,35.00),
    ('iPhone XR','troca-de-bateria','Premium homologada Anatel',297.00,350.00,10,35.00),
    ('iPhone 16 Pro Max','troca-de-vidro-traseiro',null,890.00,989.90,9,109.99),
    ('iPhone 16 Pro','troca-de-vidro-traseiro',null,890.00,989.90,9,109.99),
    ('iPhone 16 Plus','troca-de-vidro-traseiro',null,800.00,889.90,8,111.24),
    ('iPhone 16','troca-de-vidro-traseiro',null,800.00,889.90,8,111.24),
    ('iPhone 15 Pro Max','troca-de-vidro-traseiro',null,710.00,789.90,7,112.84),
    ('iPhone 15 Pro','troca-de-vidro-traseiro',null,710.00,789.90,7,112.84),
    ('iPhone 15 Plus','troca-de-vidro-traseiro',null,620.00,689.90,6,114.98),
    ('iPhone 15','troca-de-vidro-traseiro',null,620.00,689.90,6,114.98),
    ('iPhone 14 Pro Max','troca-de-vidro-traseiro',null,530.00,589.90,5,117.98),
    ('iPhone 14 Pro','troca-de-vidro-traseiro',null,530.00,589.90,5,117.98),
    ('iPhone 14 Plus','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 14','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 13 Pro Max','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 13 Pro','troca-de-vidro-traseiro',null,440.00,489.90,4,122.47),
    ('iPhone 13 mini','troca-de-vidro-traseiro',null,350.00,389.90,3,129.97),
    ('iPhone 13','troca-de-vidro-traseiro',null,350.00,389.90,3,129.97),
    ('iPhone 12 Pro Max','troca-de-vidro-traseiro',null,390.00,439.90,4,109.97),
    ('iPhone 12 Pro','troca-de-vidro-traseiro',null,390.00,439.90,4,109.97),
    ('iPhone 12 mini','troca-de-vidro-traseiro',null,390.00,389.90,4,97.47),
    ('iPhone 12','troca-de-vidro-traseiro',null,300.00,339.90,3,113.30),
    ('iPhone 11 Pro Max','troca-de-vidro-traseiro',null,290.00,319.90,3,106.63),
    ('iPhone 11 Pro','troca-de-vidro-traseiro',null,300.00,339.90,3,113.30),
    ('iPhone 11','troca-de-vidro-traseiro',null,260.00,289.90,2,144.95)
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
    join public.services s on s.company_id = co.id and s.slug = c.service_slug
    left join public.service_options o
      on o.company_id = co.id and o.service_id = s.id and o.name = c.option_name
)
-- 3b. insere as que ainda não existem (ex.: XR, bateria com opção nova)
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
      and p.service_option_id is not distinct from r.option_id
 );

-- 3c. bateria: preços antigos sem opção (service_option_id null) ficam
-- inativos para não duplicar com a opção Premium homologada Anatel.
update public.prices p
   set active = false, updated_at = now()
  from public.companies co, public.services s
 where co.slug = 'iplay'
   and p.company_id = co.id
   and s.company_id = co.id and s.slug = 'troca-de-bateria'
   and p.service_id = s.id
   and p.service_option_id is null
   and p.active = true;

-- 4. "sob consulta" na campanha => preço inativo no catálogo público
update public.prices p
   set active = false, updated_at = now()
  from public.companies co, public.device_models m, public.services s
 where co.slug = 'iplay'
   and p.company_id = co.id
   and m.company_id = co.id and p.model_id = m.id
   and s.company_id = co.id and p.service_id = s.id
   and p.active = true
   and (
     -- tela: 17 Air (todas) e XR Original Remanufaturada
     (s.slug = 'troca-de-tela' and m.name = 'iPhone 17 Air')
     or (s.slug = 'troca-de-tela' and m.name = 'iPhone XR'
         and p.service_option_id in (
           select id from public.service_options
            where company_id = co.id and service_id = s.id
              and name = 'Original Remanufaturada'))
     -- bateria: linhas 16 e 17
     or (s.slug = 'troca-de-bateria' and m.family in ('16','17'))
     -- vidro traseiro: linha 17
     or (s.slug = 'troca-de-vidro-traseiro' and m.family = '17')
   );

commit;

-- Conferência rápida (rodar depois, fora da transação):
-- select m.name, s.slug, o.name, p.pix_price, p.card_price,
--        p.installment_count, p.installment_price, p.active
--   from public.prices p
--   join public.companies co on co.id = p.company_id and co.slug = 'iplay'
--   join public.device_models m on m.id = p.model_id
--   join public.services s on s.id = p.service_id
--   left join public.service_options o on o.id = p.service_option_id
--  where s.slug in ('troca-de-tela','troca-de-bateria','troca-de-vidro-traseiro')
--  order by s.slug, m.sort_order, o.sort_order;
