// import React from 'react';

// const CartItem = ({ item, onRemove }) => {
//   if (!item || !item.productId) return null;

//   const { image, title } = item.productId;

//   return (
//     <div className="flex items-center justify-between border p-4 mb-2 rounded shadow">
//       <div className="flex items-center gap-4">
//         <img src={image} alt={title} className="w-20 h-20 object-cover rounded" />
//         <div>
//           <h3 className="text-lg font-semibold">{title}</h3>
//         </div>
//       </div>
//       <button
//         onClick={() => onRemove(item.id)} // ✅ fixed from item.id to item._id
//         className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//       >
//         Remove
//       </button>
//     </div>
//   );
// };

// export default CartItem;
