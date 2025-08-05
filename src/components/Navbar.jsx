import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { FaShoppingCart } from 'react-icons/fa';

const Navbar = () => {
  const [uniqueCount, setUniqueCount] = useState(0);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/cart/get');
        const items = res.data?.data || [];

        // Only count unique items
        const uniqueProductCount = items.length;
        setUniqueCount(uniqueProductCount);
      } catch (error) {
        console.error('Failed to fetch cart:', error.message);
        setUniqueCount(0);
      }
    };

    fetchCart();
  }, []);

  return (
    <nav className="bg-blue-700 text-white p-4 shadow-md flex justify-between items-center">
      <Link to="/" className="text-xl font-bold tracking-wide">🛒 MyStore</Link>

      <ul className="flex gap-6 items-center">
        <li>
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
        </li>
        <li>
          <Link to="/cart" className="relative hover:text-yellow-300 transition">
            <FaShoppingCart className="inline mr-1" />
            <span className="absolute -top-2 -right-4 bg-yellow-400 text-black rounded-full px-2 text-xs">
              {uniqueCount}
            </span>
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
