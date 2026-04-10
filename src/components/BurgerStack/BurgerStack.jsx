// src/components/BurgerStack/BurgerStack.jsx

const BurgerStack = (props) => {
  return <ul>
    {props.ingredients.map((ingredient, index) => (
      <li key={index} style={{ backgroundColor: ingredient.color }}>
          {ingredient.name}
        <button onClick={() => props.removeFromBurger(ingredient)}>X</button>
      </li>
    ))}
    {props.ingredients.length === 0 && (
      <li>No Ingredients</li>
    )}
  </ul>;
};

export default BurgerStack;
