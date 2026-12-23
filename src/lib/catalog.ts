import type { Database } from '@/integrations/supabase/types';
export type Vehicle = Database['public']['Tables']['vehicles']['Row'];
export type Branch = Database['public']['Tables']['branches']['Row'];
export const whatsappNumber = '554431101309';
export function whatsappUrl(model?: string) {
  const message = model ? `Olá! Tenho interesse no Fiat ${model}. Gostaria de consultar versões, condições e disponibilidade na Fancar.` : 'Olá! Gostaria de falar com a equipe da Fancar Fiat.';
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
export function priceLabel(cents: number | null) {
  return cents === null ? 'Sob consulta' : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(cents / 100);
}
export function wrapIndex(index: number, count: number) { return count > 0 ? ((index % count) + count) % count : 0; }
export function carouselEase(x: number) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 24; i++) {
    const t = (lo + hi) / 2;
    const value = 3 * (1-t)*(1-t)*t*.51 + t*t*t;
    if (value < x) lo = t; else hi = t;
  }
  const t = (lo + hi) / 2;
  return 3*(1-t)*t*t*.98 + t*t*t;
}
export function inverseEase(value: number) {
  let lo = 0, hi = 1;
  for (let i=0;i<24;i++) { const t=(lo+hi)/2; if(carouselEase(t)<value) lo=t; else hi=t; }
  return (lo+hi)/2;
}
export interface CatalogFilters { q?: string; model?: string; year?: string; maxPrice?: string; }
export function filterVehicles(vehicles: Vehicle[], filters: CatalogFilters) {
  const query=(filters.q ?? '').trim().toLocaleLowerCase('pt-BR');
  const max=Number(filters.maxPrice);
  return vehicles.filter(v => (!query || `${v.model} ${v.model_year} ${v.version ?? ''}`.toLocaleLowerCase('pt-BR').includes(query)) && (!filters.model || filters.model === v.model) && (!filters.year || filters.year === String(v.model_year)) && (!filters.maxPrice || !Number.isFinite(max) || max < 0 || (v.price_cents !== null && v.price_cents <= max*100)));
}
export function pageHead(title: string, description: string, image?: string) {
  return { meta: [{ title: `${title} | Fancar Fiat` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Fancar Fiat` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }, ...(image?.startsWith('https://') ? [{ property: 'og:image', content: image }, { name: 'twitter:image', content: image }] : [])] };
}
export function localImage(url: string) { return url.replace(/^\/__l5e\/assets-v1\/[^/]+\//, '/images/veiculos/'); }
