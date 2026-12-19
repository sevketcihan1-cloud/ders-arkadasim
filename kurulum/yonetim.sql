-- eysaneliz.com yönetim sayfası: tek yönetici parolası, yalnız ea_y_* işlevleri çağrılabilir.
-- Parola ilk kez /yonetim/ sayfasından belirlenir; bu dosya çalıştıktan sonra 24 saat açıktır.
-- Süre geçerse yeniden açmak için: update ea_y set kurulum_bitis = now() + interval '1 hour', parola_hash = null;
create table if not exists public.ea_y (
  id int primary key check (id = 1),
  parola_hash text,
  kurulum_bitis timestamptz
);
create table if not exists public.ea_y_oturum (
  jeton_hash text primary key,
  son timestamptz not null default now()
);
alter table public.ea_y enable row level security;
alter table public.ea_y_oturum enable row level security;
revoke all on public.ea_y, public.ea_y_oturum from anon, authenticated;
insert into public.ea_y (id, kurulum_bitis) values (1, now() + interval '24 hours') on conflict (id) do nothing;

create or replace function public.ea_y_jeton() returns text
language plpgsql security definer set search_path = public, extensions as $$
declare j text := encode(gen_random_bytes(24), 'hex');
begin
  delete from ea_y_oturum where son < now() - interval '12 hours';
  insert into ea_y_oturum (jeton_hash) values (encode(digest(j, 'sha256'), 'hex'));
  return j;
end $$;

create or replace function public.ea_y_mi(p_jeton text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
declare v text;
begin
  if p_jeton is null or length(p_jeton) <> 48 then return false; end if;
  update ea_y_oturum set son = now()
    where jeton_hash = encode(digest(p_jeton, 'sha256'), 'hex') and son > now() - interval '12 hours'
    returning jeton_hash into v;
  return v is not null;
end $$;

create or replace function public.ea_y_durum() returns json
language sql security definer set search_path = public as $$
  select json_build_object('kurulum', (select parola_hash is null and kurulum_bitis > now() from ea_y where id = 1),
                           'hazir', (select parola_hash is not null from ea_y where id = 1))
$$;

create or replace function public.ea_y_kur(p_parola text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  if char_length(coalesce(p_parola, '')) < 8 or char_length(p_parola) > 72 then
    return json_build_object('hata', 'Parola en az 8 karakter olmalı.');
  end if;
  update ea_y set parola_hash = crypt(p_parola, gen_salt('bf', 10)), kurulum_bitis = null
    where id = 1 and parola_hash is null and kurulum_bitis > now();
  get diagnostics n = row_count;
  if n = 0 then return json_build_object('hata', 'Kurulum kapalı. Parola daha önce belirlenmiş ya da süre dolmuş.'); end if;
  return json_build_object('jeton', ea_y_jeton());
end $$;

create or replace function public.ea_y_giris(p_parola text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare ip text := ea_ip(); h text;
begin
  if (select count(*) from ea_deneme where tur = 'y-giris' and anahtar = ip and zaman > now() - interval '15 minutes') >= 5
     or (select count(*) from ea_deneme where tur = 'y-giris' and zaman > now() - interval '1 hour') >= 20 then
    return json_build_object('hata', 'Çok fazla yanlış deneme oldu. Bir süre sonra yeniden deneyin.');
  end if;
  select parola_hash into h from ea_y where id = 1;
  if h is null or h <> crypt(coalesce(p_parola, ''), h) then
    insert into ea_deneme (tur, anahtar) values ('y-giris', ip);
    return json_build_object('hata', 'Parola yanlış.');
  end if;
  return json_build_object('jeton', ea_y_jeton());
end $$;

create or replace function public.ea_y_liste(p_jeton text) returns json
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not ea_y_mi(p_jeton) then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  return json_build_object('liste', coalesce((
    select json_agg(s order by s.son desc) from (
      select k.ad, k.olusma, k.son,
        (select count(*) from ea_oturum o where o.kullanici_id = k.id) as cihaz,
        d.guncelleme as ders_son,
        (select count(*) from jsonb_object_keys(case when jsonb_typeof(d.veri -> 'konu') = 'object' then d.veri -> 'konu' else '{}'::jsonb end)) as ders_konu,
        (select round(avg((x.v)::text::numeric) * 100)
           from jsonb_each(case when jsonb_typeof(d.veri -> 'konu') = 'object' then d.veri -> 'konu' else '{}'::jsonb end) e
           cross join lateral (
             select value as v from jsonb_array_elements(case when jsonb_typeof(e.value -> 't') = 'array' then e.value -> 't' else '[]'::jsonb end)
             union all
             select value from jsonb_each(case when jsonb_typeof(e.value -> 't') = 'object' then e.value -> 't' else '{}'::jsonb end)
             union all
             select e.value -> 'en' where e.value -> 't' is null
           ) x
           where jsonb_typeof(x.v) = 'number') as ders_basari,
        i.guncelleme as ing_son,
        m.guncelleme as mah_son
      from ea_kullanici k
      left join ea_ilerleme d on d.kullanici_id = k.id and d.uygulama = 'ders'
      left join ea_ilerleme i on i.kullanici_id = k.id and i.uygulama = 'ingilizce'
      left join ea_ilerleme m on m.kullanici_id = k.id and m.uygulama = 'mahalle'
    ) s), '[]'::json));
end $$;

create or replace function public.ea_y_detay(p_jeton text, p_ad text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint;
begin
  if not ea_y_mi(p_jeton) then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  select id into k from ea_kullanici where ad_k = lower(trim(coalesce(p_ad, '')));
  if k is null then return json_build_object('hata', 'Böyle bir takma ad yok.'); end if;
  return json_build_object('veriler', coalesce((
    select json_object_agg(uygulama, veri) from ea_ilerleme where kullanici_id = k and uygulama in ('ders', 'ingilizce')), '{}'::json));
end $$;

create or replace function public.ea_y_kod(p_jeton text, p_ad text, p_kod text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint;
begin
  if not ea_y_mi(p_jeton) then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  if char_length(coalesce(p_kod, '')) < 4 or char_length(p_kod) > 32 then return json_build_object('hata', 'Kod en az 4 harf ya da rakam olmalı.'); end if;
  update ea_kullanici set kod_hash = crypt(p_kod, gen_salt('bf', 8)) where ad_k = lower(trim(coalesce(p_ad, ''))) returning id into k;
  if k is null then return json_build_object('hata', 'Böyle bir takma ad yok.'); end if;
  delete from ea_oturum where kullanici_id = k;
  return json_build_object('tamam', true);
end $$;

create or replace function public.ea_y_sil(p_jeton text, p_ad text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint;
begin
  if not ea_y_mi(p_jeton) then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  delete from ea_kullanici where ad_k = lower(trim(coalesce(p_ad, ''))) returning id into k;
  if k is null then return json_build_object('hata', 'Böyle bir takma ad yok.'); end if;
  return json_build_object('tamam', true);
end $$;

create or replace function public.ea_y_parola(p_jeton text, p_eski text, p_yeni text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare h text;
begin
  if not ea_y_mi(p_jeton) then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  if char_length(coalesce(p_yeni, '')) < 8 or char_length(p_yeni) > 72 then return json_build_object('hata', 'Yeni parola en az 8 karakter olmalı.'); end if;
  select parola_hash into h from ea_y where id = 1;
  if h is null or h <> crypt(coalesce(p_eski, ''), h) then return json_build_object('hata', 'Eski parola yanlış.'); end if;
  update ea_y set parola_hash = crypt(p_yeni, gen_salt('bf', 10)) where id = 1;
  delete from ea_y_oturum where jeton_hash <> encode(digest(p_jeton, 'sha256'), 'hex');
  return json_build_object('tamam', true);
end $$;

create or replace function public.ea_y_cikis(p_jeton text) returns json
language plpgsql security definer set search_path = public, extensions as $$
begin
  delete from ea_y_oturum where jeton_hash = encode(digest(coalesce(p_jeton, ''), 'sha256'), 'hex');
  return json_build_object('tamam', true);
end $$;

revoke execute on function public.ea_y_jeton(), public.ea_y_mi(text) from public, anon, authenticated;
revoke execute on function public.ea_y_durum(), public.ea_y_kur(text), public.ea_y_giris(text), public.ea_y_liste(text), public.ea_y_kod(text, text, text), public.ea_y_sil(text, text), public.ea_y_parola(text, text, text), public.ea_y_cikis(text) from public;
grant execute on function public.ea_y_durum(), public.ea_y_kur(text), public.ea_y_giris(text), public.ea_y_liste(text), public.ea_y_kod(text, text, text), public.ea_y_sil(text, text), public.ea_y_parola(text, text, text), public.ea_y_cikis(text) to anon, authenticated;
revoke execute on function public.ea_y_detay(text, text) from public;
grant execute on function public.ea_y_detay(text, text) to anon, authenticated;
notify pgrst, 'reload schema';
