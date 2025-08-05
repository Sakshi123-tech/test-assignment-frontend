import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Add to cart & persist to MongoDB
export const addToCartItem = createAsyncThunk("cart/add", async (product) => {
  const res = await axios.post("http://localhost:8000/api/cart/create", {
    productId: product.id,
  
     quantity: 1, // ✅ Added qty field (in case backend expects it)
     
  },
  {
    headers: {
      "Content-Type": "application/json",
    },
  }
);
  return res.data.cartItem;
});

// Remove from cart & MongoDB
export const removeCartItem = createAsyncThunk("cart/remove", async (productId) => {
  await axios.delete(`http://localhost:8000/api/cart/delete-cart-item`, {
    data: { productId }, // ✅ Corrected DELETE request body
  });
  return productId;
});

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(addToCartItem.fulfilled, (state, action) => {
        const item = action.payload;
        const existing = state.items.find((i) => i.productId === item.productId);
        if (existing) {
          existing.qty += 1;
        } else {
          state.items.push({ ...item, qty: 1 });
        }
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.items = state.items.filter((i) => i.productId !== action.payload);
      });
  },
});

export default cartSlice.reducer;
