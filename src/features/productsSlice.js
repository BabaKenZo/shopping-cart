import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, title: 'Laptop', description: 'Powerful laptop', price: 1200 },
  { id: 2, title: 'Phone', description: 'Smartphone with great camera', price: 800 },
  { id: 3, title: 'Headphones', description: 'Noise-cancelling', price: 200 },
  { id: 4, title: 'Watch', description: 'Smartwatch with GPS', price: 150 },
];

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.push({ id: Date.now(), ...action.payload });
    },
  },
});

export const { addProduct } = productsSlice.actions;
export default productsSlice.reducer;
