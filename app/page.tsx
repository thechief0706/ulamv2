'use client';

import { useState, useEffect } from 'react';
import { searchRecipes, getRecipes, getSuggestedRecipes } from '@/lib/recipes';

export default function Home() {
  const [recipes, setRecipes] = useState<any[]>([]);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function loadInitialData() {
      const [allRecipes, suggested] = await Promise.all([
        getRecipes(),
        getSuggestedRecipes()
      ]);
      setRecipes(allRecipes);
      setSuggestions(suggested);
    }
    loadInitialData();
  }, []);

  useEffect(() => {
    async function handleSearch() {
      if (search) {
        const results = await searchRecipes(search);
        setRecipes(results);
      } else {
        const results = await getRecipes();
        setRecipes(results);
      }
    }
    handleSearch();
  }, [search]);

  return (
    <main className="flex min-h-screen flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-8">UlamV2</h1>
      
      <input
        type="text"
        placeholder="Search recipes..."
        className="p-2 border border-gray-300 rounded mb-8 w-full max-w-md"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {!search && (
        <section className="w-full mb-12">
          <h2 className="text-2xl font-semibold mb-4">Suggested for You</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {suggestions.map((recipe) => (
              <div key={recipe.id} className="p-4 border rounded shadow hover:shadow-lg transition">
                <h3 className="text-lg font-bold">{recipe.name}</h3>
                <p className="text-sm text-gray-600 truncate">{recipe.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="w-full">
        <h2 className="text-2xl font-semibold mb-4">{search ? 'Search Results' : 'All Recipes'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="p-4 border rounded shadow">
              <h3 className="text-lg font-bold">{recipe.name}</h3>
              <p className="text-sm text-gray-600 truncate">{recipe.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
