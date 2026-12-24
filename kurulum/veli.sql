-- Veli kaydı, veli onayı, özel eğitim kaydı ve aile sayfası.
-- veritabani.sql ve yonetim.sql'den SONRA çalıştırılır; onlardaki ea_al, ea_yaz, ea_y_liste ve ea_y_detay'ı yeniler.
-- (O iki dosya yeniden çalıştırılırsa bu dosya da ardından yeniden çalıştırılmalıdır.) Var olan kayıtları silmez.
create table if not exists public.ea_veli (
  id bigint generated always as identity primary key,
  ad text not null,
  yakinlik text not null,
  iletisim text not null unique,
  sifre_hash text not null,
  onay_surum text not null,
  olusma timestamptz not null default now(),
  son timestamptz not null default now()
);
create table if not exists public.ea_veli_cocuk (
  kullanici_id bigint primary key references public.ea_kullanici(id) on delete cascade,
  veli_id bigint not null references public.ea_veli(id) on delete cascade,
  onay_zamani timestamptz not null default now(),
  ozel_izin boolean not null default false,
  ozel_zaman timestamptz,
  ozel_surum text
);
create index if not exists ea_veli_cocuk_i on public.ea_veli_cocuk (veli_id);
create table if not exists public.ea_veli_oturum (
  jeton_hash text primary key,
  veli_id bigint not null references public.ea_veli(id) on delete cascade,
  son timestamptz not null default now()
);
create table if not exists public.ea_veli_notu (
  id bigint generated always as identity primary key,
  kullanici_id bigint not null references public.ea_kullanici(id) on delete cascade,
  veli_id bigint not null references public.ea_veli(id) on delete cascade,
  tur text not null check (tur in ('eksik', 'iyi')),
  metin text not null,
  zaman timestamptz not null default now()
);
create index if not exists ea_veli_notu_i on public.ea_veli_notu (kullanici_id);
alter table public.ea_veli enable row level security;
alter table public.ea_veli_cocuk enable row level security;
alter table public.ea_veli_oturum enable row level security;
alter table public.ea_veli_notu enable row level security;
revoke all on public.ea_veli, public.ea_veli_cocuk, public.ea_veli_oturum, public.ea_veli_notu from anon, authenticated;

-- Telefon 5xxxxxxxxx biçimine, e-posta küçük harfe çevrilir; ikisi de değilse null
create or replace function public.ea_veli_iletisim(p text) returns text language plpgsql immutable as $$
declare e text := lower(trim(coalesce(p, ''))); t text := regexp_replace(coalesce(p, ''), '\D', '', 'g');
begin
  if e ~ '^[^@\s]+@[^@\s]+\.[a-z]{2,}$' and length(e) <= 120 then return e; end if;
  if e !~ '^[0-9+() .-]+$' then return null; end if;
  t := regexp_replace(t, '^(0090|90|0)', '');
  return case when t ~ '^5[0-9]{9}$' then t end;
end $$;

create or replace function public.ea_veli_jeton(p_id bigint) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare j text := encode(gen_random_bytes(24), 'hex');
begin
  delete from ea_veli_oturum where son < now() - interval '12 hours';
  insert into ea_veli_oturum (jeton_hash, veli_id) values (encode(digest(j, 'sha256'), 'hex'), p_id);
  update ea_veli set son = now() where id = p_id;
  return j;
end $$;

create or replace function public.ea_veli_kim(p_jeton text) returns bigint
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint;
begin
  if p_jeton is null or length(p_jeton) <> 48 then return null; end if;
  update ea_veli_oturum set son = now()
    where jeton_hash = encode(digest(p_jeton, 'sha256'), 'hex') and son > now() - interval '12 hours' returning veli_id into v;
  return v;
end $$;

create or replace function public.ea_veli_cok(p_iletisim text) returns boolean
language sql security definer set search_path = public as $$
  select (select count(*) from ea_deneme where tur = 'veli' and anahtar = coalesce(p_iletisim, '?') and zaman > now() - interval '15 minutes') >= 8
      or (select count(*) from ea_deneme where tur = 'veli-ip' and anahtar = ea_ip() and zaman > now() - interval '15 minutes') >= 25
$$;

-- Çocuğun açık oturumuyla çağrılır. Aynı iletişim ve şifreyle gelen veliye kardeş olarak bağlanır.
create or replace function public.ea_veli_kayit(p_jeton text, p_ad text, p_yakinlik text, p_iletisim text, p_sifre text, p_onay boolean, p_ozel boolean, p_surum text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint := ea_kim(p_jeton); i text := ea_veli_iletisim(p_iletisim); a text := regexp_replace(trim(coalesce(p_ad, '')), '\s+', ' ', 'g'); v ea_veli%rowtype;
begin
  if k is null then return json_build_object('hata', 'Oturum kapandı. Çocuğun takma adıyla yeniden giriş yapın.', 'kod', 401); end if;
  if p_onay is not true then return json_build_object('hata', 'Devam etmek için veli onayını işaretleyin.'); end if;
  if char_length(a) < 3 or char_length(a) > 60 then return json_build_object('hata', 'Adınızı ve soyadınızı yazın.'); end if;
  if coalesce(p_yakinlik, '') not in ('Anne', 'Baba', 'Yasal vasi') then return json_build_object('hata', 'Çocuğa yakınlığınızı seçin.'); end if;
  if i is null then return json_build_object('hata', 'Cep telefonunu ya da e-postayı doğru yazın.'); end if;
  if char_length(coalesce(p_sifre, '')) < 8 or octet_length(p_sifre) > 72 then return json_build_object('hata', 'Veli şifresi en az 8 karakter olmalı.'); end if;
  if char_length(coalesce(p_surum, '')) not between 1 and 20 then return json_build_object('hata', 'Sayfayı yenileyip yeniden deneyin.'); end if;
  if ea_veli_cok(i) then return json_build_object('hata', 'Çok fazla deneme oldu. 15 dakika sonra yeniden deneyin.'); end if;
  if exists (select 1 from ea_veli_cocuk where kullanici_id = k) then return json_build_object('hata', 'Bu çocuğun veli kaydı zaten var. Aile girişinden girin.'); end if;
  select * into v from ea_veli where iletisim = i;
  if v.id is null then
    insert into ea_veli (ad, yakinlik, iletisim, sifre_hash, onay_surum) values (a, p_yakinlik, i, crypt(p_sifre, gen_salt('bf', 10)), p_surum)
      on conflict (iletisim) do nothing returning * into v;
    if v.id is null then return json_build_object('hata', 'Yeniden deneyin.'); end if;
  elsif v.sifre_hash <> crypt(p_sifre, v.sifre_hash) then
    insert into ea_deneme (tur, anahtar) values ('veli', i), ('veli-ip', ea_ip());
    return json_build_object('hata', 'Bu telefon ya da e-postayla veli kaydı var. Kardeş eklemek için o kaydın şifresini yazın.');
  end if;
  insert into ea_veli_cocuk (kullanici_id, veli_id, ozel_izin, ozel_zaman, ozel_surum)
    values (k, v.id, coalesce(p_ozel, false), case when p_ozel then now() end, case when p_ozel then p_surum end) on conflict do nothing;
  return json_build_object('tamam', true, 'ozel', coalesce(p_ozel, false));
end $$;

create or replace function public.ea_veli_giris(p_iletisim text, p_sifre text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare i text := ea_veli_iletisim(p_iletisim); v ea_veli%rowtype;
begin
  if ea_veli_cok(i) then return json_build_object('hata', 'Çok fazla yanlış deneme oldu. 15 dakika sonra yeniden deneyin.'); end if;
  select * into v from ea_veli where iletisim = i;
  if v.id is null or v.sifre_hash <> crypt(coalesce(p_sifre, ''), v.sifre_hash) then
    insert into ea_deneme (tur, anahtar) values ('veli', coalesce(i, '?')), ('veli-ip', ea_ip());
    return json_build_object('hata', 'Telefon, e-posta ya da şifre yanlış.');
  end if;
  return json_build_object('jeton', ea_veli_jeton(v.id));
end $$;

-- Veli yalnız kendine bağlı çocukları görür
create or replace function public.ea_veli_al(p_jeton text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint := ea_veli_kim(p_jeton);
begin
  if v is null then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  return json_build_object('veli', (select ad from ea_veli where id = v), 'cocuklar', coalesce((
    select json_agg(json_build_object('ad', k.ad, 'son', k.son, 'ozel_izin', c.ozel_izin, 'ozel_zaman', c.ozel_zaman,
      'veriler', coalesce((select json_object_agg(i.uygulama, i.veri) from ea_ilerleme i where i.kullanici_id = k.id and i.uygulama in ('ders', 'ingilizce', 'ozel')), '{}'::json),
      'notlar', coalesce((select json_agg(json_build_object('id', n.id, 'tur', n.tur, 'metin', n.metin, 'zaman', n.zaman) order by n.zaman desc) from ea_veli_notu n where n.kullanici_id = k.id), '[]'::json)
    ) order by k.id) from ea_veli_cocuk c join ea_kullanici k on k.id = c.kullanici_id where c.veli_id = v), '[]'::json));
end $$;

create or replace function public.ea_veli_cocugu(p_veli bigint, p_ad text) returns bigint
language sql security definer set search_path = public as $$
  select c.kullanici_id from ea_veli_cocuk c join ea_kullanici k on k.id = c.kullanici_id where c.veli_id = p_veli and k.ad_k = lower(trim(coalesce(p_ad, '')))
$$;

create or replace function public.ea_veli_izin(p_jeton text, p_ad text, p_izin boolean, p_surum text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint := ea_veli_kim(p_jeton); k bigint := ea_veli_cocugu(v, p_ad);
begin
  if v is null then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  if k is null then return json_build_object('hata', 'Bu çocuk sizin kaydınıza bağlı değil.'); end if;
  update ea_veli_cocuk set ozel_izin = coalesce(p_izin, false), ozel_zaman = now(), ozel_surum = left(p_surum, 20) where kullanici_id = k;
  if p_izin is not true then delete from ea_ilerleme where kullanici_id = k and uygulama = 'ozel'; end if;
  return json_build_object('tamam', true);
end $$;

create or replace function public.ea_veli_not_ekle(p_jeton text, p_ad text, p_tur text, p_metin text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint := ea_veli_kim(p_jeton); k bigint := ea_veli_cocugu(v, p_ad); m text := trim(coalesce(p_metin, ''));
begin
  if v is null then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  if k is null then return json_build_object('hata', 'Bu çocuk sizin kaydınıza bağlı değil.'); end if;
  if coalesce(p_tur, '') not in ('eksik', 'iyi') or char_length(m) not between 2 and 500 then return json_build_object('hata', 'Not 2-500 harf olmalı.'); end if;
  if (select count(*) from ea_veli_notu where kullanici_id = k) >= 200 then return json_build_object('hata', 'Çok fazla not var. Eskilerden birkaçını silin.'); end if;
  insert into ea_veli_notu (kullanici_id, veli_id, tur, metin) values (k, v, p_tur, m);
  return json_build_object('tamam', true);
end $$;

create or replace function public.ea_veli_not_sil(p_jeton text, p_id bigint) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint := ea_veli_kim(p_jeton);
begin
  if v is null then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  delete from ea_veli_notu where id = p_id and veli_id = v;
  return json_build_object('tamam', true);
end $$;

-- Veli kaydını siler: velinin bilgileri, notları, onayları ve çocuklarının özel eğitim kaydı gider; çocuk hesapları kalır
create or replace function public.ea_veli_sil(p_jeton text, p_sifre text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint := ea_veli_kim(p_jeton); r ea_veli%rowtype;
begin
  if v is null then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  select * into r from ea_veli where id = v;
  if ea_veli_cok(r.iletisim) then return json_build_object('hata', 'Çok fazla deneme oldu. 15 dakika sonra yeniden deneyin.'); end if;
  if r.sifre_hash <> crypt(coalesce(p_sifre, ''), r.sifre_hash) then
    insert into ea_deneme (tur, anahtar) values ('veli', r.iletisim), ('veli-ip', ea_ip());
    return json_build_object('hata', 'Şifre yanlış.');
  end if;
  delete from ea_ilerleme where uygulama = 'ozel' and kullanici_id in (select kullanici_id from ea_veli_cocuk where veli_id = v);
  delete from ea_veli where id = v;
  return json_build_object('tamam', true);
end $$;

create or replace function public.ea_veli_cikis(p_jeton text) returns json
language plpgsql security definer set search_path = public, extensions as $$
begin
  delete from ea_veli_oturum where jeton_hash = encode(digest(coalesce(p_jeton, ''), 'sha256'), 'hex');
  return json_build_object('tamam', true);
end $$;

-- Çocuğun kendi kaydı: artık veli durumu da gelir
create or replace function public.ea_al(p_jeton text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint := ea_kim(p_jeton);
begin
  if k is null then return json_build_object('hata', 'Oturum kapandı. Yeniden giriş yap.', 'kod', 401); end if;
  return json_build_object(
    'ad', (select ad from ea_kullanici where id = k),
    'veli', (select json_build_object('var', count(*) > 0, 'ozel', coalesce(bool_or(ozel_izin), false)) from ea_veli_cocuk where kullanici_id = k),
    'veriler', coalesce((select json_object_agg(uygulama, veri) from ea_ilerleme where kullanici_id = k), '{}'::json));
end $$;

create or replace function public.ea_yaz(p_jeton text, p_uygulama text, p_veri jsonb) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint := ea_kim(p_jeton);
begin
  if k is null then return json_build_object('hata', 'Oturum kapandı. Yeniden giriş yap.', 'kod', 401); end if;
  if p_uygulama not in ('ders', 'ingilizce', 'mahalle', 'ozel') then return json_build_object('hata', 'Bilinmeyen program.'); end if;
  if p_uygulama = 'ozel' then
    -- Satır kilidi: onay geri alınırken aynı anda gelen kayıt sonradan yazılamasın
    perform 1 from ea_veli_cocuk where kullanici_id = k and ozel_izin for share;
    if not found then return json_build_object('hata', 'Özel eğitim kaydı için veli onayı yok.', 'kod', 403); end if;
  end if;
  if p_veri is null or jsonb_typeof(p_veri) <> 'object' or length(p_veri::text) > 400000 then return json_build_object('hata', 'Kayıt çok büyük.'); end if;
  insert into ea_ilerleme (kullanici_id, uygulama, veri) values (k, p_uygulama, p_veri)
    on conflict (kullanici_id, uygulama) do update set veri = excluded.veri, guncelleme = now();
  return json_build_object('tamam', true);
end $$;

-- Yönetim: liste (veli ve özel eğitim eklendi)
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
        m.guncelleme as mah_son,
        z.guncelleme as ozel_son,
        (select coalesce(sum(case when jsonb_typeof(e.value -> 0) = 'number' then (e.value ->> 0)::numeric else 0 end), 0)
           from jsonb_each(case when jsonb_typeof(z.veri -> 'y') = 'object' then z.veri -> 'y' else '{}'::jsonb end) e) as ozel_yildiz,
        v.ad as veli_ad, v.yakinlik as veli_yakinlik, v.iletisim as veli_iletisim, c.onay_zamani, coalesce(c.ozel_izin, false) as ozel_izin
      from ea_kullanici k
      left join ea_ilerleme d on d.kullanici_id = k.id and d.uygulama = 'ders'
      left join ea_ilerleme i on i.kullanici_id = k.id and i.uygulama = 'ingilizce'
      left join ea_ilerleme m on m.kullanici_id = k.id and m.uygulama = 'mahalle'
      left join ea_ilerleme z on z.kullanici_id = k.id and z.uygulama = 'ozel'
      left join ea_veli_cocuk c on c.kullanici_id = k.id
      left join ea_veli v on v.id = c.veli_id
    ) s), '[]'::json));
end $$;

create or replace function public.ea_y_detay(p_jeton text, p_ad text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare k bigint;
begin
  if not ea_y_mi(p_jeton) then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  select id into k from ea_kullanici where ad_k = lower(trim(coalesce(p_ad, '')));
  if k is null then return json_build_object('hata', 'Böyle bir takma ad yok.'); end if;
  return json_build_object(
    'veriler', coalesce((select json_object_agg(uygulama, veri) from ea_ilerleme where kullanici_id = k and uygulama in ('ders', 'ingilizce', 'ozel')), '{}'::json),
    'notlar', coalesce((select json_agg(json_build_object('id', id, 'tur', tur, 'metin', metin, 'zaman', zaman) order by zaman desc) from ea_veli_notu where kullanici_id = k), '[]'::json));
end $$;

-- Şifresini unutan veliye yönetici yeni şifre verir (kimliğini telefonla doğruladıktan sonra)
create or replace function public.ea_y_veli_sifre(p_jeton text, p_ad text, p_sifre text) returns json
language plpgsql security definer set search_path = public, extensions as $$
declare v bigint;
begin
  if not ea_y_mi(p_jeton) then return json_build_object('hata', 'Oturum kapandı.', 'kod', 401); end if;
  if char_length(coalesce(p_sifre, '')) < 8 or octet_length(p_sifre) > 72 then return json_build_object('hata', 'Veli şifresi en az 8 karakter olmalı.'); end if;
  select c.veli_id into v from ea_veli_cocuk c join ea_kullanici k on k.id = c.kullanici_id where k.ad_k = lower(trim(coalesce(p_ad, '')));
  if v is null then return json_build_object('hata', 'Bu çocuğun veli kaydı yok.'); end if;
  update ea_veli set sifre_hash = crypt(p_sifre, gen_salt('bf', 10)) where id = v;
  delete from ea_veli_oturum where veli_id = v;
  return json_build_object('tamam', true);
end $$;

revoke execute on function public.ea_veli_iletisim(text), public.ea_veli_jeton(bigint), public.ea_veli_kim(text), public.ea_veli_cok(text), public.ea_veli_cocugu(bigint, text) from public, anon, authenticated;
do $$ declare f text; begin
  foreach f in array array['ea_veli_kayit(text,text,text,text,text,boolean,boolean,text)', 'ea_veli_giris(text,text)', 'ea_veli_al(text)', 'ea_veli_izin(text,text,boolean,text)', 'ea_veli_not_ekle(text,text,text,text)', 'ea_veli_not_sil(text,bigint)', 'ea_veli_sil(text,text)', 'ea_veli_cikis(text)', 'ea_y_veli_sifre(text,text,text)'] loop
    execute 'revoke execute on function public.' || f || ' from public';
    execute 'grant execute on function public.' || f || ' to anon, authenticated';
  end loop;
end $$;
notify pgrst, 'reload schema';
