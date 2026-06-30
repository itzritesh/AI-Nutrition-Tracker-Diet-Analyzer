import {

Pie,

Line

} from "react-chartjs-2";

import {

Chart as ChartJS,

ArcElement,

Tooltip,

Legend,

CategoryScale,

LinearScale,

PointElement,

LineElement

} from "chart.js";

ChartJS.register(

ArcElement,

Tooltip,

Legend,

CategoryScale,

LinearScale,

PointElement,

LineElement

);

function NutritionChart({

calories,

protein,

carbs,

fat,

weeklyCalories

}){

const pieData={

labels:[

"Protein",

"Carbs",

"Fat"

],

datasets:[

{

data:[

protein,

carbs,

fat

],

backgroundColor:[

"#4CAF50",

"#2196F3",

"#FFC107"

]

}

]

};

const lineData={

labels:[

"Mon",

"Tue",

"Wed",

"Thu",

"Fri",

"Sat",

"Sun"

],

datasets:[

{

label:"Calories",

data:weeklyCalories,

borderColor:"#4CAF50",

fill:false

}

]

};

return(

<>

<div className="chart-card">

<h2>Macronutrients</h2>

<Pie data={pieData}/>

</div>

<div className="chart-card">

<h2>Weekly Calories</h2>

<Line data={lineData}/>

</div>

</>

);

}

export default NutritionChart;