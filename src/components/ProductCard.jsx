import React from "react";

const ProductCard = ({ product, quantity, onAdd, onRemove }) => {
  return (
    <div className="bg-white p-4 rounded shadow-md flex flex-col items-center w-60">
      <img src={product.image} alt={product.title} className="h-32 object-contain mb-2" />
      <h2 className="text-md font-semibold text-center">{product.title}</h2>
      <p className="text-blue-700 font-bold mb-2">${product.price}</p>

      <div className="flex items-center gap-2">
        <button
          onClick={onRemove}
          disabled={quantity === 0}
          className={`px-2 py-1 rounded ${
            quantity > 0 ? "bg-red-500 text-white" : "bg-gray-300 text-gray-600 cursor-not-allowed"
          }`}
        >
          –
        </button>

        <span className="font-semibold text-lg">{quantity}</span>

        <button
          onClick={onAdd}
          className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
