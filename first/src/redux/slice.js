import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // value: 0,
  items:localStorage.getItem("cart")? JSON.parse(localStorage.getItem("cart")):[]
};
const addToCart = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state,action) => {
      console.log(action.payload,"aCtion")
      // state.value += 1;
      state.items.push(action.payload)
      localStorage.setItem("cart",JSON.stringify(state.items))

    },
    removeItem: (state,action) => {
     const cartData = state.items.filter(item=>item.id!=action.payload.id)
     state.items= cartData
     localStorage.setItem("cart",JSON.stringify(cartData))
    //  state.value>0? state.value -= 1:null;

    },
    clearcart :(state)=>{
      state.items= []
    }
  },
});
export const { addItem, removeItem,clearcart } = addToCart.actions;
export default addToCart.reducer;
