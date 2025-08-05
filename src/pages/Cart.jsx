// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import CartItem from '../components/CartItem';

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);

//   const fetchCartItems = async () => {
//     try {
//       const response = await axios.get("http://localhost:8000/api/cart/get");
//       setCartItems(response.data?.data || []);
//     } catch (error) {
//       console.error("Error fetching cart items:", error.message);
//     }
//   };

//   const handleRemove = async (itemId) => {
//     try {
//       await axios.delete(`http://localhost:8000/api/cart/delete/${itemId}`);
//       fetchCartItems(); // refresh cart after deletion
//     } catch (error) {
//       console.error("Error deleting cart item:", error.message);
//     }
//   };

//   useEffect(() => {
//     fetchCartItems();
//   }, []);

//   return (
//     <div className="p-4">
//       <h2 className="text-xl font-bold mb-4">Your Cart</h2>
//       {Array.isArray(cartItems) && cartItems.length > 0 ? (
//         cartItems.map((item) => (
//           <CartItem key={item._id} item={item} onRemove={handleRemove} />
//         ))
//       ) : (
//         <p>No items in your cart.</p>
//       )}
//     </div>
//   );
// };

// export default Cart;
