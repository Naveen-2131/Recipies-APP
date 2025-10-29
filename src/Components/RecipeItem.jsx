import React, { useState, useEffect } from "react";
import "./style.css";

const RecipeItem = ({ data }) => {
  const [isFav, setIsFav] = useState(false);
  const [showRecipe, setShowRecipe] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(favs.some((item) => item.idMeal === data.idMeal));
  }, [data.idMeal]);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    let updatedFavs;
    if (isFav) {
      updatedFavs = favs.filter((item) => item.idMeal !== data.idMeal);
    } else {
      updatedFavs = [...favs, data];
    }
    localStorage.setItem("favorites", JSON.stringify(updatedFavs));
    setIsFav(!isFav);
  };

  const toggleRecipe = () => setShowRecipe(!showRecipe);

  return (
    <div className="card" onClick={toggleRecipe}>
      <img src={data.strMealThumb} alt={data.strMeal} />
      <div className="info">
        <h2>{data.strMeal}</h2>
        <p>{data.strCategory} | {data.strArea}</p>
        <button className="fav-btn" onClick={toggleFavorite}>
          {isFav ? " Remove Favorite" : " Add to Favorite"}
        </button>
      </div>
      {showRecipe && (
        <div className="recipe">
          <h2>Recipe</h2>
          <p>{data.strInstructions}</p>
          <a href={data.strYoutube} target="_blank" rel="noreferrer">
            Watch Video
          </a>
        </div>
      )}
    </div>
  );
};

export default RecipeItem;
