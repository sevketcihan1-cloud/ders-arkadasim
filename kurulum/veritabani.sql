-- eysaneliz.com: takma ad + kod ile giriş ve ilerleme kaydı.
-- Tablolara dışarıdan doğrudan erişim yoktur; yalnız aşağıdaki ea_* işlevleri çağrılabilir.
create extension if not exists pgcrypto with schema extensions;

create table if not exists public.ea_kullanici (
  id bigint generated always as identity primary key,
  ad text not null,
  ad_k text not null unique,
  kod_hash text not null,
  olusma timestamptz not null default now(),
  son timestamptz not null default now()
);
create table if not exists public.ea_oturum (
  jeton_hash text primary key,
  kullanici_id bigint not null references public.ea_kullanici(id) on delete cascade,
  olusma timestamptz not null default now(),
  son timestamptz not null default now()
);
create table if not exists public.ea_ilerleme (
  kullanici_id bigint not null references public.ea_kullanici(id) on delete cascade,
  uygulama text not null,
  veri jsonb not null,
  guncelleme timestamptz not null default now(),
  primary key (kullanici_id, uygulama)
);
create table if not exists public.ea_deneme (
  id bigint generated always as identity primary key,
  tur text not null,
  anahtar text not null,
  zaman timestamptz not null default now()
);
create index if not exists ea_deneme_i on public.ea_deneme (tur, anahtar, zaman);

alter table public.ea_kullanici enable row level security;
alter table public.ea_oturum enable row level security;
alter table public.ea_ilerleme enable row level security;
alter table public.ea_deneme enable row level security;
revoke all on public.ea_kullanici, public.ea_oturum, public.ea_ilerleme, public.ea_deneme from anon, authenticated;

create or replace function public.ea_ip() returns text language sql stable as $$
  select coalesce(nullif(trim(split_part(coalesce(current_setting('request.headers', true), '{}')::json ->> 'x-forwarded-for', ',', 1)), ''), '?')
$$;

create or replace function public.ea_jeton_ver(p_id bigint) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare j text := encode(gen_random_bytes(24), 'hex');
begin
  insert into ea_oturum (jeton_hash, kullanici_id) values (encode(digest(j, 'sha256'), 'hex'), p_id);
  update ea_kullanici set son = now() where id = p_id;
  delete from ea_oturum where son < now() - interval '200 days';
  delete from ea_deneme where zaman < now() - interval '2 days';
  return j;
end $$;

create or replace function public.ea_kim(p_jeton text) returns bigint
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint;
begin
  if p_jeton is null or length(p_jeton) <> 48 then return null; end if;
  update ea_oturum set son = now() where jeton_hash = encode(digest(p_jeton, 'sha256'), 'hex') returning kullanici_id into k;
  return k;
end $$;

create or replace function public.ea_kayit(p_ad text, p_kod text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare a text := trim(coalesce(p_ad, '')); ip text := ea_ip(); yeni bigint;
begin
  if char_length(a) < 3 or char_length(a) > 16 or a !~ '^[A-Za-z0-9ÇĞİÖŞÜçğıöşü_.-]+$' then
    return json_build_object('hata', 'Takma ad 3-16 harf olmalı; yalnız harf ve rakam, boşluk yok.');
  end if;
  if char_length(coalesce(p_kod, '')) < 4 or char_length(p_kod) > 32 then
    return json_build_object('hata', 'Kod en az 4 harf ya da rakam olmalı.');
  end if;
  if (select count(*) from ea_deneme where tur = 'kayit' and anahtar = ip and zaman > now() - interval '1 day') >= 10 then
    return json_build_object('hata', 'Bugün çok fazla kayıt denendi. Yarın yeniden dene.');
  end if;
  if (select count(*) from ea_kullanici) >= 300 then
    return json_build_object('hata', 'Yeni kayıt şu an kapalı.');
  end if;
  insert into ea_deneme (tur, anahtar) values ('kayit', ip);
  begin
    insert into ea_kullanici (ad, ad_k, kod_hash) values (a, lower(a), crypt(p_kod, gen_salt('bf', 8))) returning id into yeni;
  exception when unique_violation then
    return json_build_object('hata', 'Bu takma ad alınmış. Başka bir ad dene.');
  end;
  return json_build_object('ad', a, 'jeton', ea_jeton_ver(yeni));
end $$;

create or replace function public.ea_giris(p_ad text, p_kod text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare a text := lower(trim(coalesce(p_ad, ''))); ip text := ea_ip(); k ea_kullanici%rowtype;
begin
  if (select count(*) from ea_deneme where tur = 'giris' and anahtar = a and zaman > now() - interval '15 minutes') >= 8
     or (select count(*) from ea_deneme where tur = 'giris-ip' and anahtar = ip and zaman > now() - interval '15 minutes') >= 25 then
    return json_build_object('hata', 'Çok fazla yanlış deneme oldu. 15 dakika sonra yeniden dene.');
  end if;
  select * into k from ea_kullanici where ad_k = a;
  if k.id is null or k.kod_hash <> crypt(coalesce(p_kod, ''), k.kod_hash) then
    insert into ea_deneme (tur, anahtar) values ('giris', a), ('giris-ip', ip);
    return json_build_object('hata', 'Takma ad ya da kod yanlış.');
  end if;
  return json_build_object('ad', k.ad, 'jeton', ea_jeton_ver(k.id));
end $$;

create or replace function public.ea_al(p_jeton text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint := ea_kim(p_jeton);
begin
  if k is null then return json_build_object('hata', 'Oturum kapandı. Yeniden giriş yap.', 'kod', 401); end if;
  return json_build_object(
    'ad', (select ad from ea_kullanici where id = k),
    'veriler', coalesce((select json_object_agg(uygulama, veri) from ea_ilerleme where kullanici_id = k), '{}'::json));
end $$;

create or replace function public.ea_yaz(p_jeton text, p_uygulama text, p_veri jsonb) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint := ea_kim(p_jeton);
begin
  if k is null then return json_build_object('hata', 'Oturum kapandı. Yeniden giriş yap.', 'kod', 401); end if;
  if p_uygulama not in ('ders', 'ingilizce', 'mahalle') then return json_build_object('hata', 'Bilinmeyen program.'); end if;
  if p_veri is null or jsonb_typeof(p_veri) <> 'object' or length(p_veri::text) > 400000 then return json_build_object('hata', 'Kayıt çok büyük.'); end if;
  insert into ea_ilerleme (kullanici_id, uygulama, veri) values (k, p_uygulama, p_veri)
    on conflict (kullanici_id, uygulama) do update set veri = excluded.veri, guncelleme = now();
  return json_build_object('tamam', true);
end $$;

create or replace function public.ea_cikis(p_jeton text) returns json
language plpgsql security definer set search_path = public, extensions as $$
begin
  delete from ea_oturum where jeton_hash = encode(digest(coalesce(p_jeton, ''), 'sha256'), 'hex');
  return json_build_object('tamam', true);
end $$;

-- Yalnız veritabanı sahibi çalıştırır (SQL Editor): kodunu unutan çocuğa yeni kod.
--   select ea_yonetici_kod_sifirla('takmaad', 'yenikod');
create or replace function public.ea_yonetici_kod_sifirla(p_ad text, p_yeni text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint;
begin
  if char_length(coalesce(p_yeni, '')) < 4 then return 'Kod en az 4 karakter olmalı'; end if;
  update ea_kullanici set kod_hash = crypt(p_yeni, gen_salt('bf', 8)) where ad_k = lower(trim(p_ad)) returning id into k;
  if k is null then return 'Böyle bir takma ad yok'; end if;
  delete from ea_oturum where kullanici_id = k;
  return 'Tamam: yeni kod verildi';
end $$;

revoke execute on function public.ea_jeton_ver(bigint), public.ea_kim(text), public.ea_ip(), public.ea_yonetici_kod_sifirla(text, text) from public, anon, authenticated;
revoke execute on function public.ea_kayit(text, text), public.ea_giris(text, text), public.ea_al(text), public.ea_yaz(text, text, jsonb), public.ea_cikis(text) from public;
grant execute on function public.ea_kayit(text, text), public.ea_giris(text, text), public.ea_al(text), public.ea_yaz(text, text, jsonb), public.ea_cikis(text) to anon, authenticated;
