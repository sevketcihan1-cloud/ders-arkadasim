-- Başarı tablosu: her sınıfın ilk 10 öğrencisi. Dışarıya yalnız takma ad, konu sayısı, başarı ve puan verir.
-- Puan: çözülen her testin en iyi sonucu (en çok 100). Hiç puanı olmayan listeye girmez.
-- Giriş yapmış çocuk ilk 10'da değilse kendi satırı da eklenir (ben = true).
create or replace function public.ea_siralama(p_jeton text default null) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare b bigint := ea_kim(p_jeton);
begin
  return (
    with test as (
      select k.id, k.ad, substr(e.key, 1, 1) as sinif, e.key as konu,
             case when jsonb_typeof(x.v) = 'number' then least(1, greatest(0, (x.v #>> '{}')::numeric)) end as oran
      from ea_kullanici k
      join ea_ilerleme d on d.kullanici_id = k.id and d.uygulama = 'ders'
      cross join lateral jsonb_each(case when jsonb_typeof(d.veri -> 'konu') = 'object' then d.veri -> 'konu' else '{}'::jsonb end) e
      cross join lateral (
        select value as v from jsonb_each(case when jsonb_typeof(e.value -> 't') = 'object' then e.value -> 't' else '{}'::jsonb end) where key ~ '^[0-3]$'
        union all
        select value from jsonb_array_elements(case when jsonb_typeof(e.value -> 't') = 'array' then e.value -> 't' else '[]'::jsonb end) with ordinality where ordinality <= 4
        union all
        select e.value -> 'en' where e.value -> 't' is null
      ) x
      where e.key ~ '^[3-8][a-z]{3}-[0-9]{2}$'
    ), toplam as (
      select id, ad, sinif, count(distinct konu) as konu, avg(oran) as ort, round(sum(oran) * 100) as puan
      from test where oran is not null group by id, ad, sinif having round(sum(oran) * 100) > 0
    ), sirali as (
      select *, rank() over (partition by sinif order by puan desc, ort desc) as sira,
             row_number() over (partition by sinif order by puan desc, ort desc, id) as no
      from toplam
    ), sinifli as (
      select sinif, json_agg(json_build_object('sira', sira, 'ad', ad, 'konu', konu,
               'basari', case when ort >= 1 then 100 else least(99, round(ort * 100)) end,
               'puan', puan, 'ben', id is not distinct from b) order by no) as l
      from sirali where no <= 10 or id = b group by sinif
    )
    select json_build_object('siniflar', coalesce(json_object_agg(sinif, l), '{}'::json)) from sinifli
  );
end $$;

revoke execute on function public.ea_siralama(text) from public;
grant execute on function public.ea_siralama(text) to anon, authenticated;
notify pgrst, 'reload schema';
