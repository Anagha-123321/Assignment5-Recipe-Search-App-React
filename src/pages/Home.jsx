
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to Recipe Finder 🍲</h1>

      <p>
        Discover delicious recipes and find your next favourite meal!
      </p>

      <Link to="/recipes">
        <button>Explore Recipes</button>
      </Link>
    </div>
  );
};

export default Home;
