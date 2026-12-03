
import RecipeCard from "../components/Recipecard";
import { useFavourites } from "../context/FavouriteContext";

const Favourites = () => {
  const { favourites } = useFavourites();

  return (
    <div className="container">
      <h1>❤️ My Favourite Recipes</h1>

      {favourites.length === 0 ? (
        <p>No favourite recipes yet. Start saving recipes!</p>
      ) : (
        <div className="recipe-grid">
          {favourites.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favourites;
