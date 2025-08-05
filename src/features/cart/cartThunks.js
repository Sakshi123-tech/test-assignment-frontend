import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const fetchCartItemsThunk = createAsyncThunk('cart/fetch', async () => {
  const res = await API.get('/cart');
  return res.data.data;
});

export const addToCartThunk = createAsyncThunk('cart/add', async (product) => {
  const res = await API.post('/cart', { productId: product._id });
  return res.data.data;
});

export const updateQtyThunk = createAsyncThunk('cart/update', async ({ _id, qty }) => {
  const res = await API.put('/cart', { _id, qty });
  return res.data.data;
});

export const deleteCartItemThunk = createAsyncThunk('cart/delete', async (_id) => {
  const res = await API.delete('/cart', { data: { _id } });
  return { _id };
});
