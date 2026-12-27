import { createSlice } from "@reduxjs/toolkit";

let initialState ={
    cart: {},
};

export const productSlice = createSlice({
    name: "product",
    initialState,
    reducers:{
        addToCart:(state,action)=>{
            let productData=action.payload;
            state.cart[productData.id]={
                data: productData,
                quantity:1,
            };
        },
        removeFromCart:(state,action)=>{
            let id = action.payload;
            delete state.cart[id];
        },
        increaseQuantity:(state,action)=>{
            let id = action.payload;
            state.cart[id].quantity=state.cart[id].quantity+1;
        },
        decreseQuantity:(state,action)=>{
            let id = action.payload;
            if(state.cart[id].quantity>1){
                state.cart[id].quantity=state.cart[id].quantity-1;
            }else{
                delete state.cart[id];
            }
        },
        
    },
});

export const {addToCart, removeFromCart,decreseQuantity,increaseQuantity}= productSlice.actions;
export default productSlice.reducer;