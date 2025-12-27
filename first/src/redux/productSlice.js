import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProduts = createAsyncThunk("products ", async () => {
  const response = await fetch("https://dummyjson.com/products");
  const jsonResponse = await response.json();
  return jsonResponse.products;
});
const initialState = {
  items: [],
  status: undefined,
  error: null,
};
const productSlice = createSlice({
  name: "productSlice", //name of the slice it can be anything
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchProduts.fulfilled, (state, action) => {
      (state.status = "succeeded"), (state.items = action.payload);
    });
  },
});
export default  productSlice.reducer
