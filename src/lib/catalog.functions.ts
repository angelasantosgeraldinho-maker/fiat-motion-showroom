import { createServerFn } from '@tanstack/react-start';
import { queryOptions } from '@tanstack/react-query';
import { z } from 'zod';
import type { Vehicle, Branch } from './catalog';

export const getCatalog = createServerFn({ method: 'GET' })
  .inputValidator(z.object({ category: z.string().optional(), slug: z.string().optional() }))
  .handler(async ({ data }): Promise<Vehicle[]> => {
    const { supabase } = await import('@/integrations/supabase/client');
    let query = supabase.from('vehicles').select('*').eq('published', true).order('sort_order').order('id').limit(100);
    if (data.category) query = query.eq('category', data.category);
    if (data.slug) query = query.eq('slug', data.slug);
    const result = await query;
    if (result.error) throw new Error('Não foi possível consultar o catálogo. Tente novamente.');
    return result.data;
  });
export const getBranches = createServerFn({ method: 'GET' }).handler(async (): Promise<Branch[]> => {
  const { supabase } = await import('@/integrations/supabase/client');
  const result = await supabase.from('branches').select('*').order('city').order('id').limit(20);
  if(result.error) throw new Error('Não foi possível consultar as unidades. Tente novamente.');
  return result.data;
});
export const catalogQuery = (category?: string, slug?: string) => queryOptions({ queryKey: ['catalog', category ?? 'all', slug ?? 'all'], queryFn: () => getCatalog({ data: { ...(category ? {category} : {}), ...(slug ? {slug} : {}) } }), staleTime: 60_000 });
export const branchesQuery = queryOptions({ queryKey: ['branches'], queryFn: () => getBranches(), staleTime: 60_000 });
