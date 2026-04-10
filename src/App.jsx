import { useState } from "react";
import "./App.css";
import BurgerStack from "./components/BurgerStack/BurgerStack";
import IngredientList from "./components/IngredientList/IngredientList";
import availableIngredients from "./components/AvailableIngredients/ingredients";

const App = () => {
  const [stack, setStack] = useState([]);

  const addToBurger = (ingredient) => {
    setStack([...stack, ingredient]);
  };

  const removeFromBurger = (ingredient) => {
    setStack(stack.filter((ing) => ing !== ingredient));
  };

  return (
    <main>
      <h1>Burger Stacker</h1>
      <section>
        <IngredientList
          ingredients={availableIngredients}
          addToBurger={addToBurger}
        />
        <BurgerStack 
          ingredients={stack}
          removeFromBurger={removeFromBurger} />
      </section>
    </main>
  );
};

export default App;
