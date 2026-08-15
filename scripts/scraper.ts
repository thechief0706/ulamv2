import * as cheerio from 'cheerio';
require('dotenv').config();
import { supabaseAdmin } from '../lib/supabase-admin';

async function fetchRecipeList(url: string) {
  const response = await fetch(url);
  const html = await response.text();
  const $ = cheerio.load(html);
  const recipes: { name: string; url: string }[] = [];

  $('h2').each((_, element) => {
    const link = $(element).find('a');
    if (link.length > 0) {
      recipes.push({
        name: link.text().trim(),
        url: link.attr('href')!,
      });
    }
  });
  return recipes;
}

async function scrapeRecipe(url: string) {
  const response = await fetch(url);
  const html = await response.text();
  const $ = cheerio.load(html);
  
  // Basic parsing
  return {
    name: $('h1').text().trim(),
    description: $('meta[name="description"]').attr('content') || '',
    ingredients: [], // Requires deeper parsing
    instructions: [], // Requires deeper parsing
    source_url: url,
    slug: url.split('/').filter(Boolean).pop()!,
  };
}

async function runScraper() {
  const recipeListUrl = 'https://panlasangpinoy.com/categories/recipes/';
  console.log(`Fetching recipes from ${recipeListUrl}`);
  const recipes = await fetchRecipeList(recipeListUrl);
  console.log(`Found ${recipes.length} recipes`);

  for (const recipe of recipes) {
    console.log(`Scraping ${recipe.name}...`);
    try {
      const data = await scrapeRecipe(recipe.url);
      const { error } = await supabaseAdmin.from('dishes').upsert(data, { onConflict: 'source_url' });
      if (error) console.error(`Error inserting ${recipe.name}:`, error);
      else console.log(`Successfully scraped ${recipe.name}`);
    } catch (e) {
      console.error(`Failed to scrape ${recipe.name}:`, e);
    }
  }
}

runScraper().catch(console.error);
