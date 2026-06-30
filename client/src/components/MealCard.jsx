function MealCard({ meal, onDelete }) {

  return (

    <div className="meal-card">

      <img
        src={`http://localhost:5023/uploads/${meal.image}`}
        alt={meal.foodName}
      />

      <div>

        <h2>{meal.foodName}</h2>

        <p>Calories: {meal.calories}</p>

        <p>Protein: {meal.protein} g</p>

        <p>Carbs: {meal.carbs} g</p>

        <p>Fat: {meal.fat} g</p>

        <button
          onClick={() => onDelete(meal._id)}
        >
          Delete
        </button>

      </div>

    </div>

  );

}

export default MealCard;