import { supabase } from './supabase';

export async function getSuggestedRecipes() {
  const { data, error } = await supabase
    .from('dishes')
    .select('*')
    .or('is_healthy.eq.true,is_trending.eq.true')
    .limit(6);

  if (error) throw error;
  return data;
}

export async function getRecipes() {
  const { data, error } = await supabase
    .from('dishes')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function searchRecipes(query: string) {
  const { data, error } = await supabase
    .from('dishes')
    .select('*')
    .ilike('name', `%${query}%`); // Simplified for now, trigram search is better

  if (error) throw error;
  return data;
}
