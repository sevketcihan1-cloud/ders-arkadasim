-- Yönetim sayfasındaki çocuk detayı (yonetim.sql içinde de var). Yalnız okur; yönetici oturumu ister.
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

revoke execute on function public.ea_y_detay(text, text) from public;
grant execute on function public.ea_y_detay(text, text) to anon, authenticated;
notify pgrst, 'reload schema';
