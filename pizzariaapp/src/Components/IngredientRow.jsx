const IngredientRow = ({
  ingredient,
  index,
  handleCheckboxChange,
  selectedIngredients,
}) => {
  return (
    <tr
      className={`border-b border-gray-300 ${index % 2 === 0 ? "bg-gray-50" : ""}`}
    >
      <td className="w-52 border-r border-gray-300 p-2">
        <img
          src={ingredient.image}
          className="h-16 w-20 object-cover"
          alt={`${ingredient?.tname?.split(" ").join("")}.jpg`}
        />
      </td>
      <td className="flex-1 px-4 py-3 border-r border-gray-300">
        <span className="px-4 font-semibold">{ingredient.tname}</span>
        <span className="font-semibold">₹{ingredient.price.toFixed(2)}</span>
      </td>
      <td className="px-4 text-center">
        <input
          type="checkbox"
          name=""
          id=""
          className="mx-3"
          checked={selectedIngredients.some(
            (item) => item.id === ingredient.id,
          )}
          onChange={() => handleCheckboxChange(ingredient)}
        />
        <button
          onClick={() => handleCheckboxChange(ingredient)}
          className="font-semibold text-amber-500 hover:text-amber-600"
        >
          Add
        </button>
      </td>
    </tr>
  );
};

export default IngredientRow;
