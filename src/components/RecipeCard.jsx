
import { useNavigate } from "react-router-dom";
import { useFavourites } from "../context/FavouriteContext";

const RecipeCard = ({ recipe }) => {
  const navigate = useNavigate();

  const { favourites, addFavourite, removeFavourite } =
    useFavourites();

  const isFavourite = favourites.some(
    (item) => item.idMeal === recipe.idMeal
  );

  const handleFavourite = (e) => {
    e.stopPropagation();

    if (isFavourite) {
      removeFavourite(recipe.idMeal);
    } else {
      addFavourite(recipe);
    }
  };

  const handleDetails = (e) => {
    e.stopPropagation();
    navigate(`/recipes/${recipe.idMeal}`);
  };

  return (
    <div className="recipe-card">
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />

      <div className="card-content">
        <h3>{recipe.strMeal}</h3>

        <p>{recipe.strArea || "Various"} Cuisine</p>

        <button onClick={handleDetails}>
          View Details
        </button>

        <button onClick={handleFavourite}>
          {isFavourite
            ? "❤️ Saved"
            : "🤍 Save to Favourites"}
        </button>
      </div>
    </div>
  );
};

export default RecipeCard;
