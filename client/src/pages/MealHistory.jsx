import { useEffect, useState } from "react";
import API from "../services/api";
import MealCard from "../components/MealCard";
import { toast } from "react-toastify";

function MealHistory() {

  const [meals,setMeals]=useState([]);

  const [search,setSearch]=useState("");

  const [mealType,setMealType]=useState("");

  const fetchMeals=async()=>{

    const res=await API.get("/meals",{

      params:{
        search,
        mealType
      }

    });

    setMeals(res.data.meals);

  };

  useEffect(()=>{

    fetchMeals();

  },[search,mealType]);

  const deleteMeal=async(id)=>{

    await API.delete(`/meals/${id}`);

    toast.success("Meal Deleted");

    fetchMeals();

  };

  return(

<div className="history">

<h1>Meal History</h1>

<div className="filters">

<input

placeholder="Search Food"

value={search}

onChange={e=>setSearch(e.target.value)}

/>

<select

value={mealType}

onChange={e=>setMealType(e.target.value)}

>

<option value="">All Meals</option>

<option>Breakfast</option>

<option>Lunch</option>

<option>Dinner</option>

<option>Snack</option>

</select>

</div>

{

meals.length===0?

<h2>No Meals Found</h2>

:

meals.map(meal=>

<MealCard

key={meal._id}

meal={meal}

onDelete={deleteMeal}

/>

)

}

</div>

);

}

export default MealHistory;