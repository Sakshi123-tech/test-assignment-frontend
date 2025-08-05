import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [cartMap, setCartMap] = useState({}); // productId -> cartItem

  const fetchProducts = async () => {
    const res = await axios.get("https://fakestoreapi.com/products");
    setProducts(res.data);
  };

  const fetchCart = async () => {
    const res = await axios.get("http://localhost:8000/api/cart/get");
    const map = {};
    res.data.data.forEach((item) => {
      map[item.productId] = item;
    });
    setCartMap(map);
  };

  const addToCart = async (product) => {
    await axios.post("http://localhost:8000/api/cart/create", {
      productId: product.id,
      quantity: 1,
    });
    await fetchCart(); // refresh state immediately
  };

  const removeFromCart = async (product) => {
    try {
      await axios.delete("http://localhost:8000/api/cart/delete-cart-item", {
        data: { productId: product.id }, // ✅ send in body
      });
      // refresh or update state here
    } catch (err) {
      console.error("Failed to delete:", err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCart();
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-4 bg-blue-100 p-4">
      {products.map((product) => {
        const cartItem = cartMap[product.id];
        const quantity = cartItem?.quantity || 0;

        return (
          <ProductCard
            key={product.id}
            product={product}
            quantity={quantity}
            onAdd={() => addToCart(product)}
            onRemove={() => removeFromCart(product)}
          />
        );
      })}
    </div>
  );
};

export default Home;
