
import { useState } from "react";
import useRecipes from "../hooks/useRecipes";
import Loader from "../components/Loader";
import RecipeCard from "../components/Recipecard";

const Recipes = () => {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const { data, loading, error } = useRecipes(query);

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(search.trim());
  };

  return (
    <div className="container">
      <h1>Find Your Favourite Recipes 🍽️</h1>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit" disabled={!search.trim()}>
          Search
        </button>
      </form>

      {loading && <Loader />}

      {error && <p className="error">{error}</p>}

      {!loading && !error && query && data.length === 0 && (
        <p>No recipes found. Try another search.</p>
      )}

      <div className="recipe-grid">
        {data.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default Recipes;
