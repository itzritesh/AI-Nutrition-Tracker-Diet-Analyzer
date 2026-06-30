import {
FaFire,
FaDumbbell,
FaBreadSlice,
FaTint
} from "react-icons/fa";

function StatsCard({

title,

value,

unit

}){

const getIcon=()=>{

switch(title){

case "Calories":

return <FaFire color="#ff5722" size={30}/>

case "Protein":

return <FaDumbbell color="#4caf50" size={30}/>

case "Carbs":

return <FaBreadSlice color="#2196f3" size={30}/>

case "Fat":

return <FaTint color="#ffc107" size={30}/>

default:

return null;

}

}

return(

<div className="stats-card">

<div className="stats-top">

{getIcon()}

</div>

<h4>{title}</h4>

<h2>

{value}

<span>

{unit}

</span>

</h2>

</div>

);

}

export default StatsCard;