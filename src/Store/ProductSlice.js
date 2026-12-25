import { createSlice } from "@reduxjs/toolkit";

let initialState ={
    cart: {},
};

export const productSlice = createSlice({
    name: "product",
    initialState,
    reducers:{
        addToCart:()=>{},
        removeFromCart:()=>{},
        decreseQuantity:()=>{},
        increaseQuantity:()=>{},
    },
});

export const {addToCart, removeFromCart,decreseQuantity,increaseQuantity}= productSlice.actions;
export default productSlice.reducer;