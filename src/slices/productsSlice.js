import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import { getProducts } from "../Services";

export const loadProducts = createAsyncThunk('products/loadProducts', async () => {
  const response = await getProducts();
  return response;
});
const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  // add or remove product reducers if needed
  reducers: {
    addProduct(state, action) {
      state.items.push(action.payload);
    },
    removeProduct(state, action) {
      state.items = state.items.filter(item => item.id !== action.payload.id);
    },
  },
  // extra reducers for async actions
  extraReducers: (builder) => {
    builder
        .addCase(loadProducts.pending, (state) => {
            state.status = 'loading';
        })
        .addCase(loadProducts.fulfilled, (state, action) => {
            state.status = 'succeeded';
            state.items = action.payload;
        })
        .addCase(loadProducts.rejected, (state, action) => {
            state.status = 'failed';
            state.error = action.error.message;
        });
    },
});

export default productsSlice.reducer;