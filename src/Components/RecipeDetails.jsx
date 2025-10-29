import React from "react";

const getIngredients = (meal) => {
  const items = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      items.push(`${ing}${measure ? " — " + measure.trim() : ""}`);
    }
  }
  return items;
};

export default function RecipeDetails({ recipe, onClose }) {
  const ingredients = getIngredients(recipe);

  return (
    <>
      <div className="overlay" onClick={onClose}></div>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="modal-content">
          <div className="modal-left">
            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
            <h2>{recipe.strMeal}</h2>
            <p style={{ fontWeight: 700 }} >
              {recipe.strCategory} • {recipe.strArea}
            </p>
            {recipe.strYoutube && (
              <a href={recipe.strYoutube} target="_blank" rel="noreferrer" className="link">
                 Watch Video
              </a>
            )}
          </div>
          <div className="modal-right">
            <h3>Ingredients</h3>
            <ul>
              {ingredients.map((it, idx) => (
                <li key={idx}>{it}</li>
              ))}
            </ul>

            <h3>Instructions</h3>
            <p style={{ whiteSpace: "pre-wrap" }}>{recipe.strInstructions}</p>
          </div>
        </div>
      </div>
    </>
  );
}
