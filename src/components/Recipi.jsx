import { useState, useEffect } from "react";
import Recipesdisplay from "./Recipesdisplay";

function Recipi() {
    const [recipes, setRecipes] = useState([]);
    const apiCall = async () => {
        const response = await fetch("https://dummyjson.com/recipes");
        const data = await response.json();
        setRecipes(data.recipes);
    }
    useEffect(() => {
        apiCall();
    }, []);

    console.log(recipes);
    return (
        <div>
            <h1>recipes</h1>
            <div>
                {recipes.map((i) => (
                    <Recipesdisplay
                        img={i.image [0]}
                        name={i.name}
                        ingredients={i.ingredients}
                        instructions={i.instructions}
                        prepTimeMinutes={i.prepTimeMinutes} />
                ))}
            </div>
        </div>
    );

}

export default Recipi; 