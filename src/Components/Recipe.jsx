import React, { useState, useEffect } from "react";
import RecipeDetails from "./RecipeDetails";

export default function Recipe() {
  const [search, setSearch] = useState("");
  const [meals, setMeals] = useState([]);
  const [selected, setSelected] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [viewFav, setViewFav] = useState(false);
  const [category, setCategory] = useState("All");

  // ✅ Load all meals (default) when the app opens
  useEffect(() => {
    fetchMeals(""); // empty search loads all
  }, []);

  // ✅ Fetch meals from the API
  const fetchMeals = async (query) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    const data = await res.json();
    setMeals(data.meals || []);
  };

  // ✅ Search button functionality
  const handleSearch = () => {
    if (search.trim()) fetchMeals(search.trim());
    else fetchMeals(""); // if empty, show all
  };

  // ✅ Reset everything to show all meals again
  const handleReset = () => {
    setSearch("");
    setCategory("All");
    fetchMeals("");
  };

  // ✅ Handle category selection
  const handleCategoryChange = async (value) => {
    setCategory(value);
    if (value === "All") {
      fetchMeals("");
    } else if (value === "Veg") {
      fetchMeals("salad"); // loads veg dishes
    } else if (value === "Non-Veg") {
      fetchMeals("meat");
    } else {
      fetchMeals(value); // loads chicken, mutton etc.
    }
  };

  // ✅ Filter veg/non-veg logic
  const filteredMeals = meals.filter((meal) => {
    const name = meal.strMeal.toLowerCase();
    const cat = meal.strCategory?.toLowerCase() || "";

    if (category === "Veg")
      return !/(chicken|beef|pork|mutton|lamb|fish|meat)/i.test(name + cat);

    if (category === "Non-Veg")
      return /(chicken|beef|pork|mutton|lamb|fish|meat)/i.test(name + cat);

    return true; // for all or specific categories already fetched
  });

  // ✅ Favourite toggle
  const toggleFavourite = (meal) => {
    const exists = favorites.find((fav) => fav.idMeal === meal.idMeal);
    if (exists)
      setFavorites(favorites.filter((f) => f.idMeal !== meal.idMeal));
    else setFavorites([...favorites, meal]);
  };

  const displayMeals = viewFav ? favorites : filteredMeals;

  return (
    <div>
      <div className="heading">
        <h1>Recipe Finder</h1>
      </div>

      <div className="searchBox">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search recipes..."
          className="search-bar"
        />
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>

        <button className="fav-list-btn" onClick={() => setViewFav(!viewFav)}>
          {viewFav ? "View All" : "View Favourite"}
        </button>

        <select
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="category-select"
        >
          <option>All</option>
          <option>Veg</option>
          <option>Non-Veg</option>
          <option>Chicken</option>
          <option>Beef</option>
          <option>Pork</option>
        </select>

        <button className="reset-btn" onClick={handleReset}>
          Reset
        </button>
      </div>

      <div className="container">
        {displayMeals.length > 0 ? (
          displayMeals.map((meal) => (
            <div
              className="card"
              key={meal.idMeal}
              onClick={() => setSelected(meal)}
            >
              <img src={meal.strMealThumb} alt={meal.strMeal} />
              <div className="info">
                <h2>{meal.strMeal}</h2>
                <p>{meal.strCategory}</p>
                <button
                  className="fav-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavourite(meal);
                  }}
                >
                  {favorites.find((f) => f.idMeal === meal.idMeal)
                    ? "★ Favourite"
                    : "☆ Add to Favourite"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="notSearch">No recipes found...</p>
        )}
      </div>

      {selected && (
        <RecipeDetails recipe={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
