
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const navStyle = ({ isActive }) => ({
    color: isActive ? "#ff7043" : "#333",
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: "none",
  });

  return (
    <nav className="navbar">
      <h2>🍽️ Recipe Finder</h2>

      <div className="nav-links">
        <NavLink to="/" style={navStyle} end>
          Home
        </NavLink>

        <NavLink to="/recipes" style={navStyle}>
          Recipes
        </NavLink>

        <NavLink to="/favourites" style={navStyle}>
          Favourites
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
