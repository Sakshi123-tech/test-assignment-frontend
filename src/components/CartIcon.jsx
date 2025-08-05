import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaShoppingCart } from "react-icons/fa";

const CartIcon = () => {
  const [totalQuantity, setTotalQuantity] = useState(0);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/cart/get");
        const items = res.data?.data || [];
        const total = items.reduce((sum, item) => sum + item.quantity, 0);
        setTotalQuantity(total);
      } catch (err) {
        console.error("Failed to load cart:", err.message);
      }
    };

    fetchCart();
  }, []);

  return (
    <div className="relative">
      <FaShoppingCart size={24} />
      {totalQuantity > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
          {totalQuantity}
        </span>
      )}
    </div>
  );
};

export default CartIcon;
