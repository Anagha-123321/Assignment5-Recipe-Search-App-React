
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader";

const RecipeDetail = () => {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        if (!response.data.meals) {
          setError("Recipe not found.");
          setRecipe(null);
        } else {
          setRecipe(response.data.meals[0]);
        }
      } catch (err) {
        setError("Failed to load recipe details.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) return <Loader />;

  if (error) return <p className="error">{error}</p>;

  if (!recipe) return null;

  const ingredients = Array.from({ length: 20 }, (_, i) => {
    const ingredient = recipe[`strIngredient${i + 1}`];
    const measure = recipe[`strMeasure${i + 1}`];

    return ingredient?.trim()
      ? `${measure || ""} ${ingredient}`.trim()
      : null;
  }).filter(Boolean);

  return (
    <div className="detail-container">
      <h1>{recipe.strMeal}</h1>

      <img src={recipe.strMealThumb} alt={recipe.strMeal} />

      <p>
        <strong>Category:</strong> {recipe.strCategory}
      </p>

      <p>
        <strong>Cuisine:</strong> {recipe.strArea}
      </p>

      <h2>Ingredients</h2>

      <ul>
        {ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h2>Instructions</h2>

      <p>{recipe.strInstructions}</p>

     
    </div>
  );
};

export default RecipeDetail;
